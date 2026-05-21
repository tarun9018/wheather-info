# 🌤️ Weather Information Website

A modern, responsive weather information website built with **FastAPI** and **vanilla JavaScript**. Get real-time weather updates, forecasts, and detailed weather information for any city.

## Features

✨ **Current Weather Display**
- Real-time temperature and conditions
- Feels-like temperature
- Humidity, wind speed, pressure, visibility
- UV index and air quality information
- Weather icons with current conditions

📅 **3-Day Weather Forecast**
- Daily high/low temperatures
- Weather conditions and icons
- Rain probability
- Average humidity and wind speed

🔍 **City Search**
- Auto-complete suggestions
- Search by city name
- Support for multiple locations

🎨 **Responsive Design**
- Mobile-friendly interface
- Beautiful gradient backgrounds
- Smooth animations and transitions
- Works on desktop, tablet, and mobile

## Tech Stack

- **Backend:** FastAPI (Python)
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Weather API:** [WeatherAPI.com](https://www.weatherapi.com/)
- **Server:** Uvicorn

## Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- A free API key from [WeatherAPI.com](https://www.weatherapi.com/)

## Installation

### 1. Clone or Download the Project

```bash
cd "path/to/wheather Information"
```

### 2. Create a Virtual Environment

**On Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**On macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Set Up API Key

1. Visit [WeatherAPI.com](https://www.weatherapi.com/) and sign up for a free account
2. Copy your API key
3. Create a `.env` file in the project root:

```bash
cp .env.example .env
```

4. Edit `.env` and paste your API key:

```
WEATHER_API_KEY=your_api_key_here
```

## Running the Application

### Start the Development Server

**On Windows:**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**On macOS/Linux:**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Access the Application

Open your browser and navigate to:
```
http://localhost:8000
```

## Project Structure

```
wheather Information/
├── main.py                 # FastAPI application and routes
├── requirements.txt        # Python dependencies
├── .env.example           # Example environment variables
├── .gitignore             # Git ignore file
├── README.md              # This file
├── static/
│   ├── style.css          # CSS styling
│   └── script.js          # Frontend JavaScript
└── templates/
    └── index.html         # Main HTML template
```

## API Endpoints

### Current Weather
```
GET /api/current-weather?city=London
```
Returns current weather information for a specific city.

### Forecast
```
GET /api/forecast?city=London&days=3
```
Returns weather forecast for the next 3-10 days.

### Search
```
GET /api/search?q=Lon
```
Returns search suggestions for city names.

### Health Check
```
GET /health
```
Returns server health status.

## Usage

1. **Search for a City:**
   - Enter a city name in the search box
   - View auto-complete suggestions or press Enter/click Search
   - Current weather and 3-day forecast will be displayed

2. **View Weather Details:**
   - See current temperature, conditions, and detailed metrics
   - Check 3-day forecast with daily high/low temperatures
   - View air quality and UV index information

3. **Search Multiple Locations:**
   - Search for different cities anytime
   - Previous weather data will be replaced with new results

## Configuration

### Environment Variables

Create a `.env` file with the following variables:

```
WEATHER_API_KEY=your_weatherapi_key_here
```

### Customization

You can customize the application by:

1. **Changing Forecast Days:** Edit the `days` parameter in `script.js` (default: 3)
2. **Modifying Colors:** Edit CSS variables in `static/style.css`
3. **Adding Features:** Extend `main.py` with new API endpoints
4. **Styling:** Update `static/style.css` for custom designs

## Troubleshooting

### "City not found" Error
- Make sure the city name is spelled correctly
- Try using a major city name first

### API Key Error
- Verify your API key is correctly set in `.env`
- Check that you have an active WeatherAPI account
- Ensure your account has available API calls

### Connection Refused
- Make sure the FastAPI server is running
- Check that port 8000 is not in use
- Try a different port: `uvicorn main:app --port 8001`

### CORS Errors
- The application has CORS enabled for all origins
- If issues persist, update CORS settings in `main.py`

## Deployment

### Deploy to Production

For production deployment, consider:

1. **Using Gunicorn:**
```bash
pip install gunicorn
gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app
```

2. **Using Docker:**
   - Create a `Dockerfile` (example below)
   - Build and run the container

3. **Popular Platforms:**
   - Heroku
   - Railway
   - Render
   - DigitalOcean
   - AWS (EC2, Lambda, ECS)

### Example Dockerfile

```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## API Rate Limiting

WeatherAPI.com free tier provides:
- 1,000,000 calls/month
- ~33,000 calls/day
- ~1,400 calls/hour

For higher limits, upgrade to a paid plan.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## Support

For issues, questions, or suggestions:
1. Check the troubleshooting section
2. Review WeatherAPI documentation: https://www.weatherapi.com/docs/
3. Create an issue in your project repository

## Future Enhancements

Potential features to add:
- [ ] Location-based weather (geolocation)
- [ ] Weather alerts and warnings
- [ ] Historical weather data
- [ ] Multiple unit systems (Celsius/Fahrenheit)
- [ ] Saved favorite locations
- [ ] Weather maps and radar
- [ ] Social sharing features
- [ ] Dark mode theme
- [ ] Hourly weather breakdown
- [ ] Weather comparison between cities

## Credits

- Weather data: [WeatherAPI.com](https://www.weatherapi.com/)
- Built with: FastAPI, JavaScript, HTML5, CSS3

---

**Made with ❤️ | Weather Information Website**
