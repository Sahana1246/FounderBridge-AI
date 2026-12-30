
import sys
import json

from pathlib import Path
from contextlib import redirect_stdout

BASE_DIR = Path(__file__).resolve().parents[2]

MODEL_DIR = BASE_DIR / "models" / "indic-translate-mini"

sys.path.insert(0, str(MODEL_DIR / "code"))

def main():

    request = json.load(sys.stdin)

    text = request["text"]
    source = request["source"]
    target = request["target"]

    if source not in ("en", "kn"):
        raise ValueError("Unsupported source language")

    if target not in ("en", "kn"):
        raise ValueError("Unsupported target language")

    if source == target:
        result = text

    else:

        with redirect_stdout(sys.stderr):

            from itm.infer import Translator

            translator = Translator.load(
                str(MODEL_DIR)
            )

            result = translator.translate(
                text,
                src=source,
                tgt=target
            )

    print(json.dumps({
        "translated_text": result
    }, ensure_ascii=False))

if __name__ == "__main__":
    main()