from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import routes

app = FastAPI(
    title="Precision Agriculture ML Service",
    description="Ensemble Learning models for crop yield prediction and irrigation optimization",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(routes.router, prefix="/api/v1")

@app.get("/")
async def root():
    return {"message": "ML Service for Precision Agriculture", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}