from fastapi import APIRouter
from app.schemas.prediction import (
    YieldPredictionRequest,
    YieldPredictionResponse,
    IrrigationOptimizationRequest,
    IrrigationOptimizationResponse,
    ModelInfoResponse
)
from app.services.yield_predictor import YieldPredictor
from app.services.irrigation_optimizer import IrrigationOptimizer
from datetime import datetime

router = APIRouter()

yield_predictor = YieldPredictor()
irrigation_optimizer = IrrigationOptimizer()

@router.post("/predict/yield", response_model=YieldPredictionResponse)
async def predict_yield(request: YieldPredictionRequest):
    result = yield_predictor.predict(
        features=request.features,
        cultivo_lote_id=request.cultivo_lote_id
    )
    return YieldPredictionResponse(
        rendimiento_previsto_kg=result["yield_kg"],
        confianza=result["confidence"],
        modelo=result["model_used"],
        fecha_prediccion=datetime.now()
    )

@router.post("/optimize/irrigation", response_model=IrrigationOptimizationResponse)
async def optimize_irrigation(request: IrrigationOptimizationRequest):
    result = irrigation_optimizer.optimize(
        current_humidity=request.current_humidity,
        weather_forecast=request.weather_forecast,
        crop_type=request.crop_type
    )
    return IrrigationOptimizationResponse(
        recommended_water_m3=result["water_m3"],
        confidence=result["confidence"],
        reasons=result["reasons"],
        next_irrigation_window=result["window"]
    )

@router.get("/model/info", response_model=ModelInfoResponse)
async def model_info():
    return ModelInfoResponse(
        models={
            "yield_prediction": "Ensemble (RandomForest + GradientBoosting + XGBoost)",
            "irrigation_optimization": "GradientBoostingRegressor"
        },
        version="1.0.0",
        last_trained=datetime(2024, 1, 15, 8, 0, 0)
    )