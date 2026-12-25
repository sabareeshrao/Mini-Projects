from switchable_llm.adapter import Adapter

class ModelLimitReached(RuntimeError):
    pass


class BudgetedAdapter(Adapter):
    def __init__(self, base: Adapter, limit: int):
        super().__init__(base.settings, base.client, base.mode)
        self.base, self.limit, self.calls = base, limit, 0
    def ask(self, prompt: str, structured: bool = False):
        if self.calls >= self.limit:
            raise ModelLimitReached()
        self.calls += 1
        return self.base.ask(prompt, structured=structured)
