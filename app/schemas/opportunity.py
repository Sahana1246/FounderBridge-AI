
from pydantic import BaseModel, Field

class OpportunityRequest(BaseModel):

    profile_id: str = Field(min_length=1)

    question: str = Field(
        min_length=5,
        max_length=500
    )

    include_ai: bool = False