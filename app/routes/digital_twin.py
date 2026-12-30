
from fastapi import APIRouter

from app.schemas.finance import FinancialRequest

from app.services.digital_twin import simulate_scenarios


router = APIRouter(
    prefix="/digital-twin",
    tags=["Business Digital Twin"]
)


@router.post("/simulate")
def digital_twin_simulation(data: FinancialRequest):

    return simulate_scenarios(data)
