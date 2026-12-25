import json
import re
from langchain_core.messages import AIMessage
from langchain_ollama import ChatOllama
from langchain_openai import ChatOpenAI
from switchable_llm.adapter import Adapter
from switchable_llm.config import Settings, load_settings

def payload(messages):
    return json.loads(messages[-1][1].split("\nINPUT_JSON\n", 1)[1])

def response(grades):
    return AIMessage(content=json.dumps(dict(grades=grades)))

class FixtureClient:
    def __init__(self, predictions):
        self.predictions, self.requests = predictions, []

    def invoke(self, messages):
        p = payload(messages)
        self.requests.append(p)
        return response([dict(id=d["id"], relevant=self.predictions[d["id"]]) for d in p["documents"]])

STOP = set("a an the is are was were be been can may should must why how what when which where to of in on at for from as by and or it its that this does do with not".split())

def tokens(text: str) -> set[str]:
    return set(re.findall(r"[a-z0-9]+", text.lower())) - STOP

def lexical_score(question: str, chunk: str) -> float:
    q = tokens(question)
    return len(q & tokens(chunk))/len(q) if q else 0.0

class LexicalClient:
    def __init__(self, threshold: float):
        self.threshold = threshold

    def invoke(self, messages):
        p = payload(messages)
        return response([dict(id=d["id"], relevant=lexical_score(p["question"], d["text"]) >= self.threshold)
                         for d in p["documents"]])

def live_adapter(allow_api: bool, local_model: str | None) -> Adapter:
    settings = load_settings()
    if settings.backend == "api":
        if not allow_api or local_model:
            raise ValueError("API runs are non-private; require --allow-api and no --local-model.")
        client = ChatOpenAI(model=settings.model, api_key=settings.api_key,
                            base_url="https://api.openai.com/v1", temperature=0,
                            max_tokens=600, max_retries=0, timeout=30)
    else:
        settings = Settings("local", local_model or settings.model)
        client = ChatOllama(model=settings.model, temperature=0, num_predict=600,
                            base_url="http://127.0.0.1:11434",
                            client_kwargs={"timeout": 30, "trust_env": False})
    return Adapter(settings, client, "live")
