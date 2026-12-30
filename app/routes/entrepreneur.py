
from fastapi import APIRouter, HTTPException

from app.schemas.entrepreneur import EntrepreneurProfile

from app.services.entrepreneur import (
    save_profile,
    get_profile,
    get_all_profiles
)

router = APIRouter(
    prefix="/entrepreneur",
    tags=["Entrepreneur"]
)

@router.post("/profile", status_code=201)
def create_profile(profile: EntrepreneurProfile):

    profile_id = save_profile(profile)

    return {
        "status": "success",
        "message": "Entrepreneur profile saved",
        "profile_id": profile_id,
        "profile": profile.model_dump()
    }

@router.get("/profiles")
def list_profiles():

    profiles = get_all_profiles()

    return {
        "total": len(profiles),
        "profiles": profiles
    }

@router.get("/profile/{profile_id}")
def retrieve_profile(profile_id: str):

    profile = get_profile(profile_id)

    if profile is None:
        raise HTTPException(
            status_code=404,
            detail="Entrepreneur profile not found"
        )

    return profile