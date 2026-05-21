from fastapi import FastAPI, HTTPException, Query
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
from fastapi.middleware.cors import CORSMiddleware
import httpx
import os
from typing import Optional

app = FastAPI(title="Weather Information Website")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files
app.mount("/static", StaticFiles(directory="static"), name="static")

# WeatherAPI configuration
WEATHER_API_KEY = os.getenv("WEATHER_API_KEY", "YOUR_API_KEY_HERE")
WEATHER_API_BASE_URL = "https://api.weatherapi.com/v1"

@app.get("/", response_class=HTMLResponse)
async def get_home():
    """Serve the main HTML page"""
    with open("templates/index.html", "r") as f:
        return f.read()


@app.get("/api/current-weather")
async def get_current_weather(city: str = Query(..., description="City name")):
    """Get current weather for a city"""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"{WEATHER_API_BASE_URL}/current.json",
                params={
                    "key": WEATHER_API_KEY,
                    "q": city,
                    "aqi": "yes"
                }
            )
            
            if response.status_code == 400:
                raise HTTPException(status_code=404, detail="City not found")
            elif response.status_code != 200:
                raise HTTPException(status_code=500, detail="Weather API error")
            
            data = response.json()
            
            return {
                "success": True,
                "city": data["location"]["name"],
                "country": data["location"]["country"],
                "temperature": data["current"]["temp_c"],
                "feels_like": data["current"]["feelslike_c"],
                "condition": data["current"]["condition"]["text"],
                "icon": data["current"]["condition"]["icon"],
                "humidity": data["current"]["humidity"],
                "wind_kph": data["current"]["wind_kph"],
                "pressure_mb": data["current"]["pressure_mb"],
                "visibility_km": data["current"]["vis_km"],
                "uv_index": data["current"]["uv"],
                "aqi": data["current"]["air_quality"]
            }
    
    except httpx.RequestError as e:
        raise HTTPException(status_code=500, detail=f"Request failed: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")


@app.get("/api/forecast")
async def get_forecast(city: str = Query(..., description="City name"), days: int = Query(3, ge=1, le=10)):
    """Get weather forecast for a city"""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"{WEATHER_API_BASE_URL}/forecast.json",
                params={
                    "key": WEATHER_API_KEY,
                    "q": city,
                    "days": days,
                    "aqi": "no"
                }
            )
            
            if response.status_code == 400:
                raise HTTPException(status_code=404, detail="City not found")
            elif response.status_code != 200:
                raise HTTPException(status_code=500, detail="Weather API error")
            
            data = response.json()
            
            forecast_data = []
            for day in data["forecast"]["forecastday"]:
                forecast_data.append({
                    "date": day["date"],
                    "max_temp": day["day"]["maxtemp_c"],
                    "min_temp": day["day"]["mintemp_c"],
                    "avg_temp": day["day"]["avgtemp_c"],
                    "condition": day["day"]["condition"]["text"],
                    "icon": day["day"]["condition"]["icon"],
                    "chance_of_rain": day["day"]["daily_chance_of_rain"],
                    "avg_humidity": day["day"]["avg_humidity"],
                    "wind_kph": day["day"]["maxwind_kph"]
                })
            
            return {
                "success": True,
                "city": data["location"]["name"],
                "country": data["location"]["country"],
                "forecast": forecast_data
            }
    
    except httpx.RequestError as e:
        raise HTTPException(status_code=500, detail=f"Request failed: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")


@app.get("/api/search")
async def search_cities(q: str = Query(..., description="Search query", min_length=2)):
    """Search for cities"""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"{WEATHER_API_BASE_URL}/current.json",
                params={
                    "key": WEATHER_API_KEY,
                    "q": q
                }
            )
            
            if response.status_code == 200:
                data = response.json()
                return {
                    "success": True,
                    "results": [{
                        "name": data["location"]["name"],
                        "region": data["location"]["region"],
                        "country": data["location"]["country"]
                    }]
                }
            else:
                return {"success": False, "results": []}
    
    except Exception as e:
        return {"success": False, "results": [], "error": str(e)}


@app.get("/health")
async def health():
    """Health check endpoint"""
    return {"status": "healthy"}
