
import json
import httpx

from app.core.config import (
    OLLAMA_URL,
    OLLAMA_MODEL,
    LLM_TIMEOUT
)

def generate_response(
    system_prompt: str,
    user_prompt: str
) -> str:

    payload = {
        "model": OLLAMA_MODEL,
        "messages": [
            {
                "role": "system",
                "content": system_prompt
            },
            {
                "role": "user",
                "content": user_prompt
            }
        ],
        "stream": True,
        "keep_alive": "10m",
        "options": {
            "temperature": 0.3,
            "num_predict": 256,
            "num_ctx": 2048
        }
    }

    answer = []

    print("Generating AI response...\n")

    with httpx.stream(
        "POST",
        f"{OLLAMA_URL}/api/chat",
        json=payload,
        timeout=httpx.Timeout(
            LLM_TIMEOUT,
            connect=10.0
        ),
        trust_env=False
    ) as response:

        response.raise_for_status()

        for line in response.iter_lines():

            if not line:
                continue

            data = json.loads(line)

            if "error" in data:
                raise RuntimeError(data["error"])

            content = data.get(
                "message", {}
            ).get("content", "")

            print(content, end="", flush=True)

            answer.append(content)

            if data.get("done"):
                print()
                return "".join(answer)

    raise RuntimeError(
        "Ollama ended the stream unexpectedly."
    )