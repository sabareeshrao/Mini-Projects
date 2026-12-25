def format_record(prompt: str, model: str) -> str:
    prompt = prompt.strip()
    if not prompt:
        raise ValueError("Prompt cannot be empty.")
    return f"[{model}] {prompt}"
