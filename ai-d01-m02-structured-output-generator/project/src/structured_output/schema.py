from pydantic import BaseModel, ConfigDict, Field


class LanguageFact(BaseModel):
    model_config = ConfigDict(strict=True, extra="forbid", str_strip_whitespace=True)
    language: str = Field(min_length=1)
    creator: str = Field(min_length=1)


def parse_fact(text: str) -> LanguageFact:
    return LanguageFact.model_validate_json(text)


def fact_schema() -> dict:
    return LanguageFact.model_json_schema()
