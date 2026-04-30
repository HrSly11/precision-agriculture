from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score
import numpy as np
import joblib
import os

def generate_synthetic_data(n_samples: int = 1000):
    np.random.seed(42)

    temperatura = np.random.uniform(15, 35, n_samples)
    humedad = np.random.uniform(30, 90, n_samples)
    precipitacion = np.random.uniform(0, 50, n_samples)
    dias_crecimiento = np.random.uniform(30, 150, n_samples)
    area = np.random.uniform(1, 20, n_samples)

    rendimiento_base = (
        0.4 * temperatura +
        0.3 * humedad +
        0.2 * precipitacion +
        0.1 * dias_crecimiento
    ) * area * np.random.uniform(0.8, 1.2)

    X = np.column_stack([temperatura, humedad, precipitacion, dias_crecimiento, area])
    y = rendimiento_base

    return X, y

def train_models():
    print("Generando datos sintéticos...")
    X, y = generate_synthetic_data()

    print("Dividiendo datos...")
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    models = {
        "random_forest": RandomForestRegressor(n_estimators=100, max_depth=10, random_state=42),
        "gradient_boosting": GradientBoostingRegressor(n_estimators=100, max_depth=5, random_state=42),
    }

    for name, model in models.items():
        print(f"Entrenando {name}...")
        model.fit(X_train, y_train)

        y_pred = model.predict(X_test)
        rmse = np.sqrt(mean_squared_error(y_test, y_pred))
        r2 = r2_score(y_test, y_pred)

        print(f"  RMSE: {rmse:.2f}")
        print(f"  R²: {r2:.4f}")

    os.makedirs("models", exist_ok=True)
    for name, model in models.items():
        joblib.dump(model, f"models/{name}.joblib")
        print(f"Modelo guardado: models/{name}.joblib")

    print("Entrenamiento completado!")

if __name__ == "__main__":
    train_models()