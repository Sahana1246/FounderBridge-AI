
from uuid import uuid4
from contextlib import closing

from app.core.database import get_connection
from app.schemas.entrepreneur import EntrepreneurProfile

def save_profile(profile: EntrepreneurProfile):

    profile_id = str(uuid4())

    data = profile.model_dump()
    data["profile_id"] = profile_id

    with closing(get_connection()) as connection:

        connection.execute("""
            INSERT INTO entrepreneurs (
                profile_id,
                name,
                location,
                language,
                business_idea,
                budget,
                experience,
                business_stage,
                main_challenge
            )
            VALUES (
                :profile_id,
                :name,
                :location,
                :language,
                :business_idea,
                :budget,
                :experience,
                :business_stage,
                :main_challenge
            )
        """, data)

        connection.commit()

    return profile_id

def get_profile(profile_id: str):

    with closing(get_connection()) as connection:

        profile = connection.execute("""
            SELECT * FROM entrepreneurs
            WHERE profile_id = ?
        """, (profile_id,)).fetchone()

    if profile is None:
        return None

    return dict(profile)

def get_all_profiles():

    with closing(get_connection()) as connection:

        profiles = connection.execute("""
            SELECT * FROM entrepreneurs
            ORDER BY created_at DESC
        """).fetchall()

    return [dict(profile) for profile in profiles]