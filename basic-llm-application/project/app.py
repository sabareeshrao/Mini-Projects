import argparse
import os


def demo_answer(prompt):
    if prompt.casefold() == "what is an llm?":
        return "An LLM is a large language model that generates text."
    return "Demo received: " + prompt


def request_text(client, model, prompt):
    response = client.responses.create(
        model=model,
        input=prompt,
        max_output_tokens=150,
        store=False,
    )
    if not response.output_text.strip():
        raise ValueError("The model returned no text.")
    return response.output_text


def live_answer(prompt):
    key = os.getenv("OPENAI_API_KEY")
    model = os.getenv("LLM_MODEL")
    if not key or not model:
        raise ValueError("Set OPENAI_API_KEY and LLM_MODEL for live mode.")
    try:
        from openai import OpenAI, OpenAIError
    except ImportError:
        raise ValueError("Install requirements-live.txt for live mode.") from None
    try:
        client = OpenAI(api_key=key, timeout=30.0, max_retries=0)
        return request_text(client, model, prompt)
    except OpenAIError:
        raise ValueError("Live request failed. Check key, model, network or billing.") from None


def answer(prompt, live=False):
    prompt = prompt.strip()
    if not prompt:
        raise ValueError("Prompt cannot be empty.")
    return live_answer(prompt) if live else demo_answer(prompt)


def main():
    parser = argparse.ArgumentParser(description="Send a prompt and display a reply.")
    parser.add_argument("prompt", help="Text to send")
    parser.add_argument("--live", action="store_true", help="Use the real model")
    args = parser.parse_args()
    try:
        text = answer(args.prompt, args.live)
    except ValueError as error:
        parser.exit(1, f"Error: {error}\n")
    mode = "LIVE" if args.live else "DEMO (not an LLM)"
    print(f"{mode}: {text}")


if __name__ == "__main__":
    main()
