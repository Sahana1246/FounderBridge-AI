
from fastapi import APIRouter, HTTPException

from app.schemas.stress_tester import StressTestRequest

from app.services.stress_advisor import generate_stress_report

router = APIRouter(
    prefix="/stress-tester",
    tags=["AI Business Stress Tester"]
)

@router.post("/analyze")
def analyze_business(request: StressTestRequest):

    report = generate_stress_report(
        profile_id=request.profile_id,
        data=request.financials,
        include_ai=request.include_ai
    )

    if report is None:
        raise HTTPException(
            status_code=404,
            detail="Entrepreneur profile not found"
        )

    return report