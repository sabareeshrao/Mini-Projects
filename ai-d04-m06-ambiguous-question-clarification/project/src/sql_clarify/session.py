from pathlib import Path

from sql_draft.generator import generate
from sql_draft.provider import Provider
from .rules import Rule, find_rule, vague_recent
from .state import Choice, Clarification, Resolution, Session, MAX_TURNS, check_question


def choice_prompt(rule: Rule) -> Clarification:
    return Clarification(kind="choice", rule_id=rule.id, question=rule.question,
                         options=[Choice(id=o.id, label=o.label) for o in rule.options])


def restate_prompt(question: str) -> Clarification:
    return Clarification(kind="restatement", rule_id=None, question=question, options=[])


def advance(path: Path, original: str, current: str, history: list[Resolution],
            calls: int, provider: Provider) -> Session:
    current = check_question(current)
    base = {"version": 1, "original_question": original, "effective_question": current,
            "history": history}
    rule = find_rule(current)
    if rule is not None:
        return Session(**base, status="pending", clarification=choice_prompt(rule),
                       generation=None, model_calls=calls)
    if vague_recent(current):
        prompt = restate_prompt("Which period (e.g. last 30 dataset days or latest calendar year)? Restate the full question.")
        return Session(**base, status="pending", clarification=prompt,
                       generation=None, model_calls=calls)
    result = generate(path, current, provider)
    calls += result.attempts
    if result.status == "clarification":
        prompt = restate_prompt(result.draft.clarifying_question)
        return Session(**base, status="pending", clarification=prompt,
                       generation=None, model_calls=calls)
    return Session(**base, status="draft", clarification=None,
                   generation=result, model_calls=calls)


def start(path: Path, question: str, provider: Provider) -> Session:
    original = check_question(question)
    return advance(path, original, original, [], 0, provider)


def resume(path: Path, session: Session, answer: str, provider: Provider,
           *, restated: bool = False) -> Session:
    if session.status != "pending" or session.clarification is None:
        raise ValueError("Only a pending session can resume.")
    if len(session.history) >= MAX_TURNS:
        raise ValueError("Clarification limit reached; start a new full question.")
    pending = session.clarification
    rule = find_rule(session.effective_question)
    if rule is not None:
        if restated or pending != choice_prompt(rule):
            raise ValueError("Choose a current offered rule option.")
        option = next((o for o in rule.options if o.id == answer), None)
        if option is None:
            raise ValueError("Answer is not an offered option.")
        current = option.resolved_question
    else:
        if not restated or pending.kind != "restatement":
            raise ValueError("Submit a complete restated question.")
        current = check_question(answer)
        if current.casefold() == session.effective_question.casefold():
            raise ValueError("Restated question must change the request.")
    turn = Resolution(asked=pending.question, answer=answer, resolved_question=current)
    return advance(path, session.original_question, current,
                   [*session.history, turn], session.model_calls, provider)
