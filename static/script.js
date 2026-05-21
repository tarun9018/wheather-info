// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const errorMessage = document.getElementById('errorMessage');
const loadingSpinner = document.getElementById('loadingSpinner');
const currentWeatherSection = document.getElementById('currentWeatherSection');
const forecastSection = document.getElementById('forecastSection');
const suggestions = document.getElementById('suggestions');

// Event Listeners
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        fetchWeatherData(city);
    } else {
        showError('Please enter a city name');
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            fetchWeatherData(city);
        }
    }
});

cityInput.addEventListener('input', (e) => {
    const query = e.target.value.trim();
    if (query.length < 2) {
        suggestions.classList.remove('active');
        return;
    }
    
    fetchSuggestions(query);
});

// Fetch weather data for a city
async function fetchWeatherData(city) {
    try {
        showLoading(true);
        hideError();
        currentWeatherSection.style.display = 'none';
        forecastSection.style.display = 'none';

        // Fetch current weather
        const currentResponse = await fetch(`/api/current-weather?city=${encodeURIComponent(city)}`);
        if (!currentResponse.ok) {
            throw new Error('Failed to fetch weather data');
        }
        
        const currentData = await currentResponse.json();
        displayCurrentWeather(currentData);

        // Fetch forecast
        const forecastResponse = await fetch(`/api/forecast?city=${encodeURIComponent(city)}&days=3`);
        if (forecastResponse.ok) {
            const forecastData = await forecastResponse.json();
            displayForecast(forecastData);
        }

        cityInput.value = '';
        suggestions.classList.remove('active');
    } catch (error) {
        console.error('Error:', error);
        showError(error.message || 'Failed to fetch weather data. Please try again.');
    } finally {
        showLoading(false);
    }
}

// Display current weather
function displayCurrentWeather(data) {
    if (!data.success) {
        showError(data.error || 'Weather data not available');
        return;
    }

    document.getElementById('cityName').textContent = data.city;
    document.getElementById('countryName').textContent = data.country;
    document.getElementById('weatherIcon').src = `https:${data.icon}`;
    document.getElementById('weatherIcon').alt = data.condition;
    document.getElementById('temperature').textContent = `${Math.round(data.temperature)}°C`;
    document.getElementById('condition').textContent = data.condition;
    document.getElementById('feelsLike').textContent = `Feels like ${Math.round(data.feels_like)}°C`;
    document.getElementById('humidity').textContent = `${data.humidity}%`;
    document.getElementById('windSpeed').textContent = `${Math.round(data.wind_kph)} km/h`;
    document.getElementById('visibility').textContent = `${data.visibility_km} km`;
    document.getElementById('pressure').textContent = `${data.pressure_mb} mb`;
    document.getElementById('uvIndex').textContent = `${data.uv_index.toFixed(1)}`;
    
    // Air quality
    const aqi = data.aqi;
    if (aqi && aqi['us-epa-index']) {
        const aqiLevel = aqi['us-epa-index'];
        const aqiLabels = ['Good', 'Moderate', 'Unhealthy for sensitive groups', 'Unhealthy', 'Very Unhealthy', 'Hazardous'];
        document.getElementById('airQuality').textContent = aqiLabels[aqiLevel - 1] || 'N/A';
    } else {
        document.getElementById('airQuality').textContent = 'N/A';
    }

    currentWeatherSection.style.display = 'block';
}

// Display forecast
function displayForecast(data) {
    if (!data.success || !data.forecast) {
        return;
    }

    const forecastContainer = document.getElementById('forecastContainer');
    forecastContainer.innerHTML = '';

    data.forecast.forEach(day => {
        const forecastItem = document.createElement('div');
        forecastItem.className = 'forecast-item';
        forecastItem.innerHTML = `
            <div class="forecast-date">${formatDate(day.date)}</div>
            <img src="https:${day.icon}" alt="${day.condition}" class="forecast-icon">
            <div class="forecast-condition">${day.condition}</div>
            <div class="forecast-temps">
                <span class="temp-max">Max: ${Math.round(day.max_temp)}°C</span>
                <span class="temp-min">Min: ${Math.round(day.min_temp)}°C</span>
            </div>
            <div class="forecast-extra">
                <div class="forecast-extra-item">💧 ${day.chance_of_rain}% rain</div>
                <div class="forecast-extra-item">💨 ${Math.round(day.wind_kph)} km/h</div>
                <div class="forecast-extra-item">Humidity: ${day.avg_humidity}%</div>
                <div class="forecast-extra-item">Avg: ${Math.round(day.avg_temp)}°C</div>
            </div>
        `;
        forecastContainer.appendChild(forecastItem);
    });

    forecastSection.style.display = 'block';
}

// Fetch suggestions
async function fetchSuggestions(query) {
    try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = await response.json();
        
        if (data.success && data.results && data.results.length > 0) {
            displaySuggestions(data.results);
        } else {
            suggestions.classList.remove('active');
        }
    } catch (error) {
        console.error('Error fetching suggestions:', error);
        suggestions.classList.remove('active');
    }
}

// Display suggestions
function displaySuggestions(results) {
    suggestions.innerHTML = '';
    
    results.forEach(result => {
        const item = document.createElement('div');
        item.className = 'suggestion-item';
        item.textContent = `${result.name}, ${result.country}`;
        item.addEventListener('click', () => {
            cityInput.value = result.name;
            suggestions.classList.remove('active');
            fetchWeatherData(result.name);
        });
        suggestions.appendChild(item);
    });
    
    suggestions.classList.add('active');
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Show/hide loading spinner
function showLoading(show) {
    loadingSpinner.style.display = show ? 'flex' : 'none';
}

// Show error message
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
}

// Hide error message
function hideError() {
    errorMessage.style.display = 'none';
}

// Click outside suggestions to close
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box')) {
        suggestions.classList.remove('active');
    }
});

// On page load - set a default city (optional)
window.addEventListener('load', () => {
    // Uncomment the line below to load weather for a default city on page load
    // fetchWeatherData('London');
});
