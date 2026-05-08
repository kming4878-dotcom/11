from fastapi import APIRouter
from services.orchestrator import run_workflow

router = APIRouter()

@router.post("/run")
def run_task(payload: dict):
    return run_workflow(payload)