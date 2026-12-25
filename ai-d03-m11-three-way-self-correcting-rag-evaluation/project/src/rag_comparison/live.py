import os
import httpx
from langchain_ollama import ChatOllama
from langchain_openai import ChatOpenAI
from switchable_llm.adapter import Adapter
from switchable_llm.config import Settings

CHAT_MODEL = "llama3.1:8b"
EMBED_MODEL = "nomic-embed-text"
def local_ready():
    with httpx.Client(timeout=2,trust_env=False) as client:
        response = client.get("http://127.0.0.1:11434/api/tags")
        response.raise_for_status()
        names = {m["name"] for m in response.json()["models"]}
    if CHAT_MODEL not in names or not ({EMBED_MODEL,EMBED_MODEL+":latest"} & names):
        raise ValueError("Required local chat or embedding model is not installed.")
def local_adapter():
    client = ChatOllama(model=CHAT_MODEL,temperature=0,num_predict=800,
                        base_url="http://127.0.0.1:11434",
                        client_kwargs={"timeout":30,"trust_env":False})
    return Adapter(Settings("local",CHAT_MODEL),client,"live")
def api_adapter(allowed):
    if not allowed:
        raise ValueError("Non-private API chat requires explicit consent.")
    model,key = os.getenv("API_MODEL","").strip(),os.getenv("OPENAI_API_KEY","").strip()
    if not model or not key:
        raise ValueError("API model or key unavailable.")
    client = ChatOpenAI(model=model,api_key=key,base_url="https://api.openai.com/v1",temperature=0,max_tokens=800,max_retries=0,timeout=30)
    return Adapter(Settings("api",model,key),client,"live")
