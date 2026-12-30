
from fastapi import APIRouter

from app.schemas.finance import FinancialRequest

from app.services.finance import calculate_finances


router = APIRouter(
    prefix="/finance",
    tags=["Financial Simulator"]
)


@router.post("/simulate")
def simulate_business(data: FinancialRequest):

    return calculate_finances(data)
