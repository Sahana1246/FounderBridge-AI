
import json
import re

from pathlib import Path


BASE_DIR = Path(__file__).resolve().parents[2]

KNOWLEDGE_PATH = (
    BASE_DIR / "data" / "knowledge" / "opportunities.json"
)


def load_knowledge():

    with open(
        KNOWLEDGE_PATH,
        "r",
        encoding="utf-8"
    ) as file:

        return json.load(file)


def tokenize(text):

    return set(
        re.findall(r"\w+", text.lower())
    )


def retrieve_opportunities(
    query: str,
    top_k: int = 3
):

    knowledge = load_knowledge()

    query_words = tokenize(query)

    ranked_results = []

    for document in knowledge:

        score = 0

        for keyword in document["keywords"]:

            keyword_words = tokenize(keyword)

            if keyword_words.issubset(query_words):

                score += 3

        name_words = tokenize(document["name"])

        score += len(
            query_words.intersection(name_words)
        )

        if score > 0:

            ranked_results.append({
                **document,
                "relevance_score": score
            })

    ranked_results.sort(
        key=lambda item: item["relevance_score"],
        reverse=True
    )

    return ranked_results[:top_k]
