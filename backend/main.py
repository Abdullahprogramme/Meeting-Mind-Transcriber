from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from backend.config import ensure_dirs
from backend.services.database import init_db
from backend.routes import status, record, process, history, export

app = FastAPI(title="MeetingMind API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(record.router, prefix="/api", tags=["record"])
app.include_router(process.router, prefix="/api", tags=["process"])
app.include_router(export.router, prefix="/api", tags=["export"])
app.include_router(history.router, prefix="/api", tags=["history"])
app.include_router(status.router, prefix="/api", tags=["status"])

@app.on_event("startup")
async def startup_event():
    ensure_dirs()
    init_db()
    print("MeetingMind backend ready on port 8766")

@app.exception_handler(Exception)
async def global_exception_handler(request, exc):
    return JSONResponse(status_code=500, content={"error": str(exc)})
