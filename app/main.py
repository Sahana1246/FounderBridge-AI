from app.routes.mentor import router as mentor_router
from fastapi import FastAPI
from contextlib import asynccontextmanager
from app.routes.finance import router as finance_router
from app.core.database import init_db
from app.routes.entrepreneur import router as entrepreneur_router
from app.routes.digital_twin import router as digital_twin_router
from app.routes.stress_tester import router as stress_tester_router
from app.routes.opportunity import router as opportunity_router
from app.routes.execution import router as execution_router
from app.routes.language import router as language_router
from pathlib import Path
from fastapi.staticfiles import StaticFiles
@asynccontextmanager
async def lifespan(app: FastAPI):

    init_db()

    yield

app = FastAPI(
    title="FounderBridge AI",
    description="An inclusive AI co-founder for entrepreneurs",
    version="1.0.0",
    lifespan=lifespan
)

app.include_router(entrepreneur_router)
app.include_router(mentor_router)
app.include_router(finance_router)
app.include_router(digital_twin_router)
app.include_router(stress_tester_router)
app.include_router(opportunity_router)
app.include_router(execution_router)
app.include_router(language_router)
@app.get("/")
def home():

    return {
        "message": "FounderBridge AI is running",
        "team": "EquiNova"
    }

@app.get("/health")
def health_check():

    return {"status": "healthy"}
BASE_DIR = Path(__file__).resolve().parents[1]

app.mount(
    "/ui",
    StaticFiles(
        directory=str(BASE_DIR / "frontend"),
        html=True
    ),
    name="frontend"
)