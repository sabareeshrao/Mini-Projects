import json
from langchain_core.embeddings import Embeddings
from local_retrieval.embeddings import CheckedEmbeddings
from local_retrieval.records import Chunk
from adaptive_rag_graph.fixture import ScenarioClient
from switchable_llm.adapter import Adapter
from switchable_llm.config import Settings
from .data import IDS
def load_plan(path):
    rows = [json.loads(line) for line in path.read_text().splitlines()]
    if tuple(r["id"] for r in rows)!=IDS or any(set(r)!={"id","fixed","local","api"} for r in rows):
        raise ValueError("Invalid scenario plan.")
    allowed = {"correct","wrong","refuse","rewrite","regenerate"}
    if any(r[k] not in allowed for r in rows for k in ("fixed","local","api")) or any(r["fixed"] not in {"correct","wrong","refuse"} for r in rows):
        raise ValueError("Invalid controlled outcome.")
    return {r["id"]:r for r in rows}
WRONG = "Controlled incorrect answer."

def mock_chunks(cases):
    chunks = []
    for case in cases:
        text = case.reference or WRONG
        chunks.extend((Chunk(case.id+"A","oracle-fixture.txt",1,case.id+"|"+text),
                       Chunk(case.id+"B","oracle-fixture.txt",1,case.id+"|"+WRONG)))
    return tuple(chunks)
class OracleVectors(Embeddings):
    def __init__(self, cases):
        self.questions = {c.question:c.id for c in cases}
        self.questions.update({c.question+" focused evidence":c.id for c in cases})
    def vector(self, id):
        return [float(id == value) for value in IDS]
    def embed_query(self, text):
        return self.vector(self.questions[text])
    def embed_documents(self, texts):
        return [self.vector(t.split("|",1)[0]) for t in texts]

def mock_embeddings(cases):
    return CheckedEmbeddings("oracle-fixture:one-hot",OracleVectors(cases))

def draft(text, id):
    return {"claims":[{"text":text,"citation_ids":[id]}]}
def mock_adapter(case, outcome, config):
    id = case.id
    answer = case.reference if outcome in {"correct","rewrite","regenerate"} else WRONG
    final = draft(answer,id+"A" if answer==case.reference else id+"B") if outcome!="refuse" else {"claims":[]}
    replies = {"draft":[final],"grounding":[{"grounded":True,"unsupported_claims":[]}]}
    if outcome=="refuse": replies["grounding"]=[]
    if config!="fixed":
        replies.update(route=[{"datasource":"vectorstore"}],grade=[[id+"A",id+"B"]],usefulness=[{"useful":True,"reason":"Controlled fixture."}])
        if outcome in {"rewrite","refuse"}:
            replies["grade"] = [[], [] if outcome=="refuse" else [id+"A",id+"B"]]
            replies["rewrite"] = [{"query":case.question+" focused evidence"}]
        if outcome=="regenerate":
            replies["draft"].insert(0,draft(WRONG,"missing-citation"))
    backend = "api" if config=="api" else "local"
    return Adapter(Settings(backend,"mock-"+config),ScenarioClient({"replies":replies}),"fixture")
