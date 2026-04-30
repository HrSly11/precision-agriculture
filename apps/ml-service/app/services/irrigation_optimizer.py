from typing import Dict, Any, List
from datetime import datetime, timedelta

class IrrigationOptimizer:
    def __init__(self):
        self.crop_requirements = {
            "trigo": {"min_humidity": 40, "optimal_humidity": 60, "water_per_ha": 25},
            "maiz": {"min_humidity": 35, "optimal_humidity": 55, "water_per_ha": 30},
            "soja": {"min_humidity": 45, "optimal_humidity": 65, "water_per_ha": 20},
        }

    def optimize(self, current_humidity: float, weather_forecast: Dict, crop_type: str) -> Dict[str, Any]:
        crop_req = self.crop_requirements.get(crop_type.lower(), self.crop_requirements["trigo"])

        reasons = []
        recommended_water = crop_req["water_per_ha"]

        if current_humidity < crop_req["min_humidity"]:
            deficit = crop_req["min_humidity"] - current_humidity
            recommended_water += deficit * 0.5
            reasons.append(f"Bajo nivel de humedad ({current_humidity}%)")

        if current_humidity > crop_req["optimal_humidity"] + 10:
            recommended_water *= 0.5
            reasons.append("Humedad elevada - reducir cantidad")

        if weather_forecast.get("rain_probability", 0) > 60:
            recommended_water *= 0.7
            reasons.append("Probabilidad alta de lluvia")

        if weather_forecast.get("temperature", 25) > 30:
            recommended_water *= 1.2
            reasons.append("Temperatura alta - aumentar riego")

        next_window = self._calculate_next_window(current_humidity, crop_req["optimal_humidity"])

        confidence = 0.75 + (abs(current_humidity - crop_req["optimal_humidity"]) / 100) * 0.1

        return {
            "water_m3": round(recommended_water, 2),
            "confidence": round(min(confidence, 0.95), 3),
            "reasons": reasons if reasons else ["Condiciones normales"],
            "window": next_window.isoformat()
        }

    def _calculate_next_window(self, current: float, optimal: float) -> datetime:
        if current < optimal - 15:
            return datetime.now() + timedelta(hours=6)
        elif current < optimal - 5:
            return datetime.now() + timedelta(hours=12)
        elif current > optimal + 15:
            return datetime.now() + timedelta(days=3)
        else:
            return datetime.now() + timedelta(days=2)