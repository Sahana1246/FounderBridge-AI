
from pydantic import BaseModel, Field


class FinancialRequest(BaseModel):

    selling_price: int = Field(gt=0)

    variable_cost: int = Field(ge=0)

    monthly_sales: int = Field(ge=0)

    fixed_expenses: int = Field(ge=0)
