import sqlite3
from pathlib import Path
from schema_link.context import build_context
from sql_clarify.rules import find_rule, vague_recent
from sql_clarify.session import choice_prompt, restate_prompt
from sql_clarify.state import check_question
from sql_draft.generator import Generation
from sql_draft.schema import parse_draft
from sql_validator.validator import validate_generation
from sql_executor.executor import execute_validated
from sql_executor.contract import ERRORS
from .budget import Budget
from .feedback import HINTS, messages_for, safe_preview, validation_feedback
from .state import State, Trace


class Nodes:
    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):
        self.path = path
        self.budget = budget
        self.choice = choice
        self.timeout = timeout

    def event(self, node, outcome, target, **updates):
        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)

    def fail(self, node, reason, **updates):
        return self.event(node, reason, "finish", status="failed", reason=reason,
                          draft=None, approval=None, result=None, **updates)

    def pending(self, node, clarification, reason):
        return self.event(node, reason, "finish", status="clarification", reason=reason,
                          clarification=clarification.model_dump(), draft=None,
                          approval=None, result=None)

    def clarify(self, state: State):
        try:
            question = check_question(state["question"])
        except (ValueError, TypeError, UnicodeError):
            return self.fail("clarify", "question_denied")
        rule = find_rule(question)
        if rule is not None:
            options = {option.id: option for option in rule.options}
            if self.choice not in options:
                return self.pending("clarify", choice_prompt(rule), "choice_required")
            question = options[self.choice].resolved_question
        elif self.choice is not None:
            return self.fail("clarify", "unexpected_choice")
        if vague_recent(question):
            prompt = restate_prompt("Restate the full question with an explicit metric and period.")
            return self.pending("clarify", prompt, "restatement_required")
        return self.event("clarify", "resolved" if rule else "clear", "select",
                          question=question)

    def select(self, state: State):
        try:
            context = build_context(self.path, state["question"])
        except (ValueError, OSError, sqlite3.Error):
            return self.fail("select", "context_error")
        status = context["status"]
        if status in ("clarify", "unknown"):
            prompt = restate_prompt("Restate the question using a specific approved business metric.")
            return self.pending("select", prompt, "metric_required")
        if status != "linked":
            return self.fail("select", "context_denied")
        return self.event("select", "linked", "generate", context=context,
                          selected_tables=tuple(context["selected_tables"]))

    def recover(self, node, code, feedback, **updates):
        if feedback is None:
            return self.fail(node, code, **updates)
        if self.budget.calls >= self.budget.limit:
            return self.event(node, code, "finish", status="failed", reason="attempts_exhausted", feedback=feedback, draft=None, approval=None, result=None, **updates)
        return self.event(node, code, "generate", feedback=feedback, draft=None,
                          approval=None, result=None, **updates)

    def generate(self, state: State):
        if self.budget.calls >= self.budget.limit:
            return self.fail("generate", "attempts_exhausted")
        try:
            messages = messages_for(state["question"], state["context"], state["feedback"])
        except (ValueError, TypeError, KeyError, UnicodeError):
            return self.fail("generate", "prompt_error")
        try:
            reply = self.budget.complete(messages)
        except Exception:
            return self.fail("generate", "provider_error")
        try:
            draft = parse_draft(reply.output_text)
        except (ValueError, TypeError, AttributeError, UnicodeError):
            return self.recover("generate", "DRAFT_INVALID", "DRAFT_INVALID")
        if draft.needs_clarification:
            prompt = restate_prompt("Restate the full question with the desired metric, filters and period.")
            return self.pending("generate", prompt, "model_clarification")
        record = Generation("GRAPH", "draft", state["selected_tables"], 1, draft)
        return self.event("generate", "draft", "validate", draft=record,
                          approval=None, result=None)

    def validate(self, state: State):
        decision = validate_generation(state["draft"], state["selected_tables"])
        if not decision.allowed:
            hint = validation_feedback(decision.code)
            return self.recover("validate", hint or "policy_denied", hint)
        return self.event("validate", "OK", "execute", approval=decision)

    def execute(self, state: State):
        approval = state["approval"]
        if approval is None or not approval.allowed:
            return self.fail("execute", "approval_required")
        try:
            preview = safe_preview(approval)
        except (ValueError, TypeError, AttributeError):
            return self.fail("execute", "preview_error")
        result = execute_validated(self.path, approval, state["selected_tables"],
                                   timeout_seconds=self.timeout)
        display = dict(last_safe_sql=preview, last_safe_attempt=self.budget.calls)
        if result.status == "ok":
            return self.event("execute", "OK", "finish", status="ok", reason="executed",
                              result=result, feedback=None, **display)
        hint = result.code if result.code in {"DATABASE", "TIMEOUT", "RESULT_SIZE", "RESULT_LIMIT"} else None
        code = result.code if result.code in ERRORS else "execution_denied"
        return self.recover("execute", code, hint, **display)

    def finish(self, state: State):
        return self.event("finish", state["status"], "end")
