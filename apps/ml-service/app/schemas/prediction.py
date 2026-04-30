from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class YieldPredictionRequest(BaseModel):
    cultivo_lote_id: str
    features: dict

class YieldPredictionResponse(BaseModel):
    rendimiento_previsto_kg: float
    confianza: float
    modelo: str
    fecha_prediccion: datetime

class IrrigationOptimizationRequest(BaseModel):
    lote_id: str
    current_humidity: float
    weather_forecast: Optional[dict] = {}
    crop_type: str

class IrrigationOptimizationResponse(BaseModel):
    recommended_water_m3: float
    confidence: float
    reasons: list[str]
    next_irrigation_window: str

class ModelInfoResponse(BaseModel):
    models: dict
    version: str
    last_trained: datetime