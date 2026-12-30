
TRANSLATIONS = {

    "dashboard": {
        "English": "Dashboard",
        "Kannada": "ಮುಖ್ಯ ಪುಟ"
    },

    "welcome": {
        "English": "Welcome",
        "Kannada": "ಸ್ವಾಗತ"
    },

    "business_idea": {
        "English": "Business Idea",
        "Kannada": "ವ್ಯಾಪಾರ ಕಲ್ಪನೆ"
    },

    "budget": {
        "English": "Available Budget",
        "Kannada": "ಲಭ್ಯವಿರುವ ಬಜೆಟ್"
    },

    "mentor": {
        "English": "AI Business Mentor",
        "Kannada": "AI ವ್ಯಾಪಾರ ಮಾರ್ಗದರ್ಶಕ"
    },

    "revenue": {
        "English": "Monthly Revenue",
        "Kannada": "ಮಾಸಿಕ ಆದಾಯ"
    },

    "expenses": {
        "English": "Total Expenses",
        "Kannada": "ಒಟ್ಟು ವೆಚ್ಚ"
    },

    "profit": {
        "English": "Monthly Profit",
        "Kannada": "ಮಾಸಿಕ ಲಾಭ"
    },

    "loss": {
        "English": "Loss",
        "Kannada": "ನಷ್ಟ"
    },

    "break_even": {
        "English": "Break-even Units",
        "Kannada": "ಲಾಭ ಅಥವಾ ನಷ್ಟವಿಲ್ಲದ ಮಾರಾಟ ಪ್ರಮಾಣ"
    },

    "financial_simulator": {
        "English": "Financial Simulator",
        "Kannada": "ಹಣಕಾಸು ಲೆಕ್ಕಾಚಾರ"
    },

    "digital_twin": {
        "English": "Business Digital Twin",
        "Kannada": "ವ್ಯಾಪಾರ ಸನ್ನಿವೇಶ ವಿಶ್ಲೇಷಣೆ"
    },

    "stress_tester": {
        "English": "Business Stress Tester",
        "Kannada": "ವ್ಯಾಪಾರ ಅಪಾಯ ವಿಶ್ಲೇಷಣೆ"
    },

    "opportunities": {
        "English": "Opportunity Navigator",
        "Kannada": "ವ್ಯಾಪಾರ ಅವಕಾಶಗಳು"
    },

    "execution_plan": {
        "English": "Business Action Plan",
        "Kannada": "ವ್ಯಾಪಾರ ಕಾರ್ಯಯೋಜನೆ"
    },

    "government_schemes": {
        "English": "Government Schemes",
        "Kannada": "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು"
    },

    "low_demand": {
        "English": "Low Demand",
        "Kannada": "ಕಡಿಮೆ ಬೇಡಿಕೆ"
    },

    "expected_demand": {
        "English": "Expected Demand",
        "Kannada": "ನಿರೀಕ್ಷಿತ ಬೇಡಿಕೆ"
    },

    "high_demand": {
        "English": "High Demand",
        "Kannada": "ಹೆಚ್ಚಿನ ಬೇಡಿಕೆ"
    },

    "risk_level": {
        "English": "Risk Level",
        "Kannada": "ಅಪಾಯದ ಮಟ್ಟ"
    },

    "calculate": {
        "English": "Calculate",
        "Kannada": "ಲೆಕ್ಕ ಹಾಕಿ"
    },

    "ask_question": {
        "English": "Ask a Question",
        "Kannada": "ಪ್ರಶ್ನೆ ಕೇಳಿ"
    },

    "next_steps": {
        "English": "Next Steps",
        "Kannada": "ಮುಂದಿನ ಹಂತಗಳು"
    }
}


def translate_label(
    key: str,
    language: str = "English"
):

    translations = TRANSLATIONS.get(key)

    if translations is None:
        return key

    return translations.get(
        language,
        translations["English"]
    )


def get_language_pack(
    language: str = "English"
):

    return {
        key: translate_label(key, language)
        for key in TRANSLATIONS
    }
