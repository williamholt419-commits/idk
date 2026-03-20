// app.js

// Function to get user's geolocation
function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition);
    } else {
        console.log("Geolocation is not supported by this browser.");
    }
}

function showPosition(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    console.log(`Latitude: ${lat}, Longitude: ${lon}`);
    fetchWeatherData(lat, lon);
}

// Function to fetch weather data from WeatherAPI
async function fetchWeatherData(lat, lon) {
    const apiKey = 'YOUR_WEATHERAPI_KEY';
    const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${lat},${lon}`;
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        displayWeather(data);
        fetchForecastData(lat, lon);
    } catch (error) {
        console.error('Error fetching weather data:', error);
    }
}

function displayWeather(data) {
    console.log(`Current temperature: ${data.current.temp_c}°C`);
    // Add code to update the UI with weather data
}

// Function to fetch weather forecast data
async function fetchForecastData(lat, lon) {
    const apiKey = 'YOUR_WEATHERAPI_KEY';
    const forecastUrl = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${lat},${lon}&days=3`;
    try {
        const response = await fetch(forecastUrl);
        const data = await response.json();
        displayForecast(data);
    } catch (error) {
        console.error('Error fetching forecast data:', error);
    }
}

function displayForecast(data) {
    console.log(`3-day forecast: ${JSON.stringify(data.forecast.forecastday)}`);
    // Add code to update the UI with forecast data
}

// Function to handle weather alerts
function handleAlerts(alerts) {
    if (alerts.length > 0) {
        alerts.forEach(alert => {
            console.log(`Alert: ${alert.headline}`);
            // Add code to display alerts
        });
    }
}

// Function to integrate camera feeds
function updateCameraFeeds() {
    // Placeholder: Add integration for camera feeds if available
    console.log('Camera feeds integration not implemented.');
}

// Initialize app
function init() {
    getLocation();
}

init();
