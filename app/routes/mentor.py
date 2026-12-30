
import httpx

from fastapi import APIRouter, HTTPException

from app.schemas.mentor import (
    MentorRequest,
    MentorResponse
)

from app.services.mentor import ask_mentor

router = APIRouter(
    prefix="/mentor",
    tags=["AI Mentor"]
)

@router.post(
    "/chat",
    response_model=MentorResponse
)
def mentor_chat(request: MentorRequest):

    try:

        result = ask_mentor(
            request.profile_id,
            request.question
        )

    except httpx.TimeoutException:

        raise HTTPException(
            status_code=504,
            detail="AI response timed out."
        )

    except (httpx.HTTPError, RuntimeError):

        raise HTTPException(
            status_code=503,
            detail="AI service is unavailable."
        )

    if result is None:

        raise HTTPException(
            status_code=404,
            detail="Entrepreneur profile not found."
        )

    return result