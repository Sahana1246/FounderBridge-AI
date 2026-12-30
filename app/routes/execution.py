
from fastapi import APIRouter, HTTPException

from app.services.execution_engine import (
    generate_execution_plan
)


router = APIRouter(
    prefix="/execution",
    tags=["Business Execution Engine"]
)


@router.get("/plan/{profile_id}")
def get_execution_plan(profile_id: str):

    plan = generate_execution_plan(profile_id)

    if plan is None:
        raise HTTPException(
            status_code=404,
            detail="Entrepreneur profile not found"
        )

    return plan
