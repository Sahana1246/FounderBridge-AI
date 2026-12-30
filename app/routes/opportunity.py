
from fastapi import APIRouter, HTTPException

from app.schemas.opportunity import OpportunityRequest

from app.services.opportunity_navigator import (
    navigate_opportunities
)

router = APIRouter(
    prefix="/opportunities",
    tags=["Opportunity Navigator"]
)

@router.post("/search")
def search_opportunities(request: OpportunityRequest):

    report = navigate_opportunities(
        profile_id=request.profile_id,
        question=request.question,
        include_ai=request.include_ai
    )

    if report is None:
        raise HTTPException(
            status_code=404,
            detail="Entrepreneur profile not found"
        )

    return report