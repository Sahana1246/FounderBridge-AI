
from pydantic import BaseModel, Field

class MentorRequest(BaseModel):

    profile_id: str = Field(min_length=1)

    question: str = Field(
        min_length=5,
        max_length=2000
    )

class MentorResponse(BaseModel):

    profile_id: str

    business_idea: str

    language: str

    question: str

    answer: str