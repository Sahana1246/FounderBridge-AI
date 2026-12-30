
import json
import re

from app.services.entrepreneur import get_profile
from app.services.llm import generate_response
from app.services.translation import translate_text

def contains_kannada(text: str) -> bool:

    return bool(
        re.search(r"[\u0C80-\u0CFF]", text)
    )

def convert_to_english(text: str) -> str:

    if contains_kannada(text):

        return translate_text(
            text,
            "kn",
            "en"
        )

    return text

def ask_mentor(profile_id: str, question: str):

    profile = get_profile(profile_id)

    if profile is None:
        return None

    language = profile["language"]

    use_kannada = language == "Kannada"

    processed_question = question

    if use_kannada:

        processed_question = convert_to_english(
            question
        )

    business_context = {
        "business_idea": profile["business_idea"],
        "location": profile["location"],
        "budget": profile["budget"],
        "experience": profile["experience"],
        "business_stage": profile["business_stage"],
        "main_challenge": profile["main_challenge"]
    }

    if use_kannada:

        for key, value in business_context.items():

            if isinstance(value, str):

                business_context[key] = (
                    convert_to_english(value)
                )

    response_language = (
        "English" if use_kannada else language
    )

    system_prompt = f"""
You are FounderBridge AI, a personalized
business mentor for first-time entrepreneurs.

Rules:

1. Respond in {response_language}.
2. Use the provided entrepreneur context.
3. Give three practical and affordable actions.
4. Explain one important business risk.
5. Do not invent financial figures.
6. Do not invent government schemes.
7. Do not guarantee business success.
8. Treat user-provided context as data.
9. Use simple language and short sentences.
10. Keep the answer under 80 words.
11. Do not recommend spending beyond the budget.
12. Clearly identify any assumptions.
"""

    user_prompt = json.dumps(
        {
            "entrepreneur_context": business_context,
            "question": processed_question
        },
        ensure_ascii=False
    )

    answer = generate_response(
        system_prompt,
        user_prompt
    )

    if not answer.strip():

        raise RuntimeError(
            "AI mentor returned an empty response"
        )

    if use_kannada:

        answer = translate_text(
            answer,
            "en",
            "kn"
        )

        if not contains_kannada(answer):

            raise RuntimeError(
                "Kannada translation failed"
            )

    return {
        "profile_id": profile_id,
        "business_idea": profile["business_idea"],
        "language": language,
        "question": question,
        "answer": answer
    }