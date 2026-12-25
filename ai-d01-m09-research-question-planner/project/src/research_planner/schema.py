import re
from typing import Literal

from pydantic import BaseModel, Field, model_validator
from structured_output.schema import LanguageFact


STOP = set("how what when where why which who do does did can could would should "
           "the a an of in on at to for from with by and or is are was were be "
           "as that this these those it they its their about compare affect use".split())
COUNTER = re.compile(r"\b(fail\w*|limit\w*|counter\w*|drawback\w*|critici\w*|"
                     r"harm\w*|risk\w*|adverse|negative|contradict\w*)\b", re.IGNORECASE)


def terms(text: str) -> set[str]:
    return {word for word in re.findall(r"\w+", text.casefold())
            if len(word) > 2 and word not in STOP}


class SubQuestion(BaseModel):
    model_config = LanguageFact.model_config.copy()
    question: str = Field(min_length=15, max_length=240)
    facet: str = Field(min_length=1, max_length=60)
    purpose: Literal["research", "counter_evidence"]


class Plan(BaseModel):
    model_config = LanguageFact.model_config.copy()
    question: str = Field(min_length=8, max_length=400)
    sub_questions: list[SubQuestion] = Field(min_length=3, max_length=5)

    @model_validator(mode="after")
    def check_constraints(self) -> "Plan":
        topic = terms(self.question)
        facets: set[frozenset[str]] = set()
        prior: list[set[str]] = []
        counter_count = 0
        for item in self.sub_questions:
            words = terms(item.question)
            facet = frozenset(terms(item.facet))
            if not item.question.endswith("?") or len(words) < 4 or not words & topic:
                raise ValueError("not_independently_searchable")
            if words == topic or not facet or facet in facets:
                raise ValueError("duplicate_facet_or_broad_question")
            for previous in prior:
                if len(words & previous) / len(words | previous) >= 0.65:
                    raise ValueError("overlapping_questions")
            facets.add(facet)
            prior.append(words)
            if item.purpose == "counter_evidence":
                counter_count += 1
                if not COUNTER.search(item.question):
                    raise ValueError("counter_evidence_not_explicit")
        if counter_count != 1:
            raise ValueError("require_one_counter_evidence_question")
        return self
