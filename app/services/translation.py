
import json
import subprocess

from pathlib import Path

BASE_DIR = Path(__file__).resolve().parents[2]

TRANSLATION_PYTHON = (
    BASE_DIR
    / ".translation-venv"
    / "Scripts"
    / "python.exe"
)

WORKER_PATH = (
    BASE_DIR
    / "app"
    / "services"
    / "translation_worker.py"
)

def translate_text(
    text: str,
    source: str,
    target: str
) -> str:

    if source not in ("en", "kn"):
        raise ValueError("Unsupported source language")

    if target not in ("en", "kn"):
        raise ValueError("Unsupported target language")

    if not text.strip():
        return text

    if source == target:
        return text

    request = {
        "text": text,
        "source": source,
        "target": target
    }

    try:

        process = subprocess.run(
            [
                str(TRANSLATION_PYTHON),
                "-X",
                "utf8",
                str(WORKER_PATH)
            ],
            input=json.dumps(
                request,
                ensure_ascii=False
            ),
            capture_output=True,
            encoding="utf-8",
            timeout=120,
            check=True,
            cwd=str(BASE_DIR)
        )

        result = json.loads(process.stdout)

        translated = result["translated_text"]

        if not isinstance(translated, str):
            raise ValueError("Invalid translation")

        if not translated.strip():
            raise ValueError("Empty translation")

        return translated

    except subprocess.TimeoutExpired as error:

        raise RuntimeError(
            "Translation timed out"
        ) from error

    except (
        subprocess.CalledProcessError,
        OSError,
        ValueError,
        KeyError
    ) as error:

        raise RuntimeError(
            "Translation engine failed"
        ) from error