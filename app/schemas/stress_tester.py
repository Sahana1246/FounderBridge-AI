
from pydantic import BaseModel, Field
from app.schemas.finance import FinancialRequest

class StressTestRequest(BaseModel):

    profile_id: str = Field(min_length=1)

    financials: FinancialRequest

    include_ai: bool = False