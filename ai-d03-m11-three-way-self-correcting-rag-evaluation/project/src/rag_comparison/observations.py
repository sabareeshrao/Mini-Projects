import json
from switchable_llm.adapter import Adapter

class ObservedAdapter(Adapter):
    def __init__(self, base: Adapter):
        super().__init__(base.settings,base.client,base.mode)
        self.base, self.calls, self.failures = base, 0, 0
        self.input_tokens, self.output_tokens, self.usage_records = 0, 0, 0
        self.draft_contexts = []
    def ask(self, prompt: str, structured: bool = False):
        self.calls += 1
        if "\nTASK_JSON\n" in prompt:
            data = json.loads(prompt.split("\nTASK_JSON\n",1)[1])
            if data["kind"]=="draft":
                self.draft_contexts.append([e["id"] for e in data["evidence"]])
        try:
            reply = self.base.ask(prompt,structured=structured)
        except Exception:
            self.failures += 1
            raise
        usage = reply.usage
        if usage is not None and all(type(usage.get(k)) is int and usage[k]>=0 for k in ("input_tokens","output_tokens")):
            self.input_tokens += usage["input_tokens"]
            self.output_tokens += usage["output_tokens"]
            self.usage_records += 1
        return reply

    def usage(self):
        return dict(records=self.usage_records,input=self.input_tokens,output=self.output_tokens)
