from prompt_controls.provider import Reply


SAMPLE = "Python was created by Guido van Rossum."
VALID = '{"language":"Python","creator":"Guido van Rossum"}'
SCRIPTS = {
    "valid": [VALID],
    "missing": ['{"language":"Python"}'],
    "wrong-type": ['{"language":42,"creator":"Guido van Rossum"}'],
    "malformed": ['{"language":'],
    "retry": ['{"language":"Python"}', VALID],
    "exhausted": ['{"language":"Python"}', '{"language":42,"creator":"Guido van Rossum"}'],
}


class FixtureClient:
    def __init__(self, case: str):
        self.responses = self
        self.remaining = iter(SCRIPTS[case])

    def create(self, **payload) -> Reply:
        if payload["input"][-1]["content"] != "Extract the language and creator from this statement: " + SAMPLE:
            raise ValueError("Fixture only supports the documented sample.")
        text = next(self.remaining, None)
        if text is None:
            raise ValueError("Fixture has no remaining scripted reply.")
        return Reply(text, None)
