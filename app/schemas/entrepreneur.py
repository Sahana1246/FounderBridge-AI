
from pydantic import BaseModel, Field
from typing import Literal

class EntrepreneurProfile(BaseModel):

    name: str = Field(min_length=2)

    location: str

    language: Literal[
        "English", "Kannada", "Hindi"
    ] = "English"

    business_idea: str = Field(min_length=5)

    budget: float = Field(ge=0, allow_inf_nan=False)

    experience: Literal[
        "Beginner", "Intermediate", "Experienced"
    ]

    business_stage: Literal[
        "Idea", "Starting", "Existing", "Growing"
    ]

    main_challenge: str