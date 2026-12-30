
import re

from collections import Counter

from app.services.translation import translate_text


def money(value):

    return f"₹{abs(value):,.0f}"


def profit_message(value, label):

    if value < 0:

        return f"{label}: {money(value)} ನಷ್ಟ"

    if value == 0:

        return f"{label}: ಲಾಭ ಅಥವಾ ನಷ್ಟ ಇಲ್ಲ"

    return f"{label}: {money(value)} ಲಾಭ"


def add_kannada_summary(report):

    assessment = report["assessment"]

    financial = assessment["financial_summary"]

    revenue = financial["monthly_revenue"]

    expenses = financial["total_expenses"]

    profit = financial["monthly_profit"]

    contribution = financial["contribution_per_unit"]

    break_even = financial["break_even_units"]

    risk_level = assessment["risk_level"]

    risk_labels = {
        "High": "ಹೆಚ್ಚು",
        "Moderate": "ಮಧ್ಯಮ",
        "Low": "ಕಡಿಮೆ",
        "No flagged financial risk":
            "ಯಾವುದೇ ಹಣಕಾಸು ಅಪಾಯ ಗುರುತಿಸಲಾಗಿಲ್ಲ"
    }

    guidance = [

        f"ಮಾಸಿಕ ಆದಾಯ: {money(revenue)}",

        f"ಒಟ್ಟು ಮಾಸಿಕ ವೆಚ್ಚ: {money(expenses)}",

        profit_message(profit, "ಮಾಸಿಕ ಫಲಿತಾಂಶ"),

        "ಅಪಾಯದ ಮಟ್ಟ: "
        + risk_labels.get(risk_level, risk_level)
    ]

    if break_even is not None:

        guidance.append(
            f"ಲಾಭ ಅಥವಾ ನಷ್ಟವಿಲ್ಲದ ಮಾರಾಟ ಪ್ರಮಾಣ: "
            f"{break_even} ಘಟಕಗಳು"
        )

    guidance.append("\nಮುಂದಿನ ಕ್ರಮಗಳು:")

    if contribution <= 0:

        guidance.append(
            "ಮಾರಾಟದ ಬೆಲೆ ಮತ್ತು ಉತ್ಪಾದನಾ "
            "ವೆಚ್ಚವನ್ನು ಮರುಪರಿಶೀಲಿಸಿ."
        )

    elif profit < 0:

        guidance.append(
            "ವ್ಯಾಪಾರದ ವೆಚ್ಚಗಳನ್ನು ಕಡಿಮೆ ಮಾಡುವ "
            "ಮಾರ್ಗಗಳನ್ನು ಪರಿಶೀಲಿಸಿ."
        )

    else:

        guidance.append(
            "ಲಾಭದ ಪ್ರಮಾಣವನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ."
        )

    guidance.extend([

        "ಹೆಚ್ಚು ಹಣ ಖರ್ಚು ಮಾಡುವ ಮೊದಲು "
        "ಗ್ರಾಹಕರ ಬೇಡಿಕೆಯನ್ನು ಪರೀಕ್ಷಿಸಿ.",

        "ಕಡಿಮೆ ಬೇಡಿಕೆಯ ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ "
        "ಉಂಟಾಗಬಹುದಾದ ನಷ್ಟವನ್ನು ಪರಿಶೀಲಿಸಿ.",

        "ಇವು ಅಂದಾಜು ಲೆಕ್ಕಾಚಾರಗಳಾಗಿವೆ."
    ])

    report["localized_guidance"] = "\n".join(guidance)

    report["guidance_language"] = "Kannada"

    report["guidance_type"] = (
        "Rule-based financial summary"
    )

    return report


def translate_stress_advice(report):

    answer = report.get("ai_advice")

    if not answer:
        return report

    try:

        translated = translate_text(
            answer,
            "en",
            "kn"
        )

        if not re.search(
            r"[\u0C80-\u0CFF]", translated
        ):

            raise RuntimeError("Invalid Kannada output")

        number_pattern = r"-?\d+(?:[.,]\d+)*"

        original_numbers = Counter(
            re.findall(number_pattern, answer)
        )

        translated_numbers = Counter(
            re.findall(number_pattern, translated)
        )

        if original_numbers != translated_numbers:

            raise RuntimeError(
                "Financial numbers changed"
            )

        report["ai_advice"] = translated

        report["advice_language"] = "Kannada"

        report["ai_translation_status"] = "Translated"

    except RuntimeError:

        report["ai_translation_status"] = (
            "Translation failed; "
            "Kannada financial summary available"
        )

    return report
