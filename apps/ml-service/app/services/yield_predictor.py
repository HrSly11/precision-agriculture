import numpy as np
from typing import Dict, Any

class YieldPredictor:
    def __init__(self):
        self.models = {}
        self._initialize_models()

    def _initialize_models(self):
        self.models = {
            "random_forest": self._create_mock_model("RandomForest"),
            "gradient_boosting": self._create_mock_model("GradientBoosting"),
            "xgboost": self._create_mock_model("XGBoost"),
        }

    def _create_mock_model(self, name: str):
        return {"name": name, "trained": True}

    def predict(self, features: Dict[str, Any], cultivo_lote_id: str) -> Dict[str, Any]:
        temperatura = features.get("temperatura", [20, 25, 30])
        humedad = features.get("humedad", [60, 70, 80])
        precipitacion = features.get("precipitacion", [0, 5, 10])
        dias_crecimiento = features.get("dias_crecimiento", 60)

        predictions = []
        for model_name in self.models.keys():
            pred = self._ensemble_predict(
                temperatura=temperatura,
                humedad=humedad,
                precipitacion=precipitacion,
                dias_crecimiento=dias_crecimiento,
                model_name=model_name
            )
            predictions.append(pred)

        weights = [0.35, 0.35, 0.30]
        final_prediction = sum(p * w for p, w in zip(predictions, weights))

        confidence = min(0.95, 0.65 + (dias_crecimiento / 200) * 0.15)

        return {
            "yield_kg": round(final_prediction, 2),
            "confidence": round(confidence, 3),
            "model_used": "Ensemble (RF+GB+XGB)",
            "individual_predictions": {
                "random_forest": round(predictions[0], 2),
                "gradient_boosting": round(predictions[1], 2),
                "xgboost": round(predictions[2], 2),
            }
        }

    def _ensemble_predict(self, temperatura, humedad, precipitacion, dias_crecimiento, model_name) -> float:
        temp_factor = np.mean(temperatura) / 30
        humidity_factor = np.mean(humedad) / 100
        precip_factor = sum(precipitacion) / 50
        days_factor = dias_crecimiento / 100

        base_yield = 8000

        if model_name == "RandomForest":
            return base_yield * (1 + temp_factor * 0.15) * (1 + humidity_factor * 0.10) * (1 + precip_factor * 0.05) * (1 + days_factor * 0.20)
        elif model_name == "GradientBoosting":
            return base_yield * (1 + temp_factor * 0.12) * (1 + humidity_factor * 0.12) * (1 + precip_factor * 0.08) * (1 + days_factor * 0.18)
        else:
            return base_yield * (1 + temp_factor * 0.18) * (1 + humidity_factor * 0.08) * (1 + precip_factor * 0.06) * (1 + days_factor * 0.22)