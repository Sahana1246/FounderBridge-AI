
import sqlite3
from pathlib import Path
from contextlib import closing


BASE_DIR = Path(__file__).resolve().parents[2]

DB_PATH = BASE_DIR / "data" / "founderbridge.db"


def get_connection():
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)

    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row

    return connection


def init_db():

    with closing(get_connection()) as connection:

        connection.execute("""
            CREATE TABLE IF NOT EXISTS entrepreneurs (
                profile_id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                location TEXT NOT NULL,
                language TEXT NOT NULL,
                business_idea TEXT NOT NULL,
                budget REAL NOT NULL CHECK (budget >= 0),
                experience TEXT NOT NULL,
                business_stage TEXT NOT NULL,
                main_challenge TEXT NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        """)

        connection.commit()

    print("Database initialized successfully")
