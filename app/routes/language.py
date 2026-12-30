
from typing import Literal

from fastapi import APIRouter

from app.services.language import get_language_pack


router = APIRouter(
    prefix="/language",
    tags=["Multilingual Support"]
)


@router.get("/supported")
def supported_languages():

    return {
        "languages": [
            {
                "code": "en",
                "name": "English"
            },
            {
                "code": "kn",
                "name": "Kannada",
                "native_name": "ಕನ್ನಡ"
            }
        ]
    }


@router.get("/labels/{language}")
def language_labels(
    language: Literal["English", "Kannada"]
):

    return {
        "language": language,
        "labels": get_language_pack(language)
    }
