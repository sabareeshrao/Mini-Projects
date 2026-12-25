from .state import MAX_ATTEMPTS


class Budget:
    def __init__(self, provider, limit: int):
        self.provider = provider
        self.limit = limit
        self.calls = 0
    def complete(self, messages):
        if self.calls >= min(self.limit, MAX_ATTEMPTS):
            raise RuntimeError("attempt_limit")
        self.calls += 1
        return self.provider.complete(messages)
