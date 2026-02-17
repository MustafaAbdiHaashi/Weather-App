/**
 * SkyCast Weather App - Universal Version
 * Works with any city worldwide using free weather API
 */

const API_KEY = 'a0b73d00e4f86ce0be0b30a1891f585e';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchSuggestions = document.getElementById('searchSuggestions');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const unitCheckbox = document.getElementById('unitCheckbox');
const recentSearches = document.getElementById('recentSearches');
const weatherContent = document.getElementById('weatherContent');
const loadingState = document.getElementById('loadingState');
const errorState = document.getElementById('errorState');
const errorMessage = document.getElementById('errorMessage');
const forecastContainer = document.getElementById('forecastContainer');

// Weather Display Elements
const cityNameEl = document.getElementById('cityName');
const currentDateEl = document.getElementById('currentDate');
const weatherIconEl = document.getElementById('weatherIcon');
const temperatureEl = document.getElementById('temperature');
const descriptionEl = document.getElementById('weatherDescription');
const feelsLikeEl = document.getElementById('feelsLike');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('windSpeed');
const pressureEl = document.getElementById('pressure');

// App State
let currentCity = '';
let currentUnits = 'metric';
let favorites = JSON.parse(localStorage.getItem('weatherHistory')) || [];
let searchTimeout;

/**
 * Initialization
 */
function init() {
    renderRecentSearches();

    searchBtn.addEventListener('click', () => handleSearch(cityInput.value));

    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch(cityInput.value);
            searchSuggestions.classList.add('hidden');
        }
    });

    cityInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        const query = cityInput.value.trim();
        if (query.length < 3) {
            searchSuggestions.classList.add('hidden');
            return;
        }
        searchTimeout = setTimeout(() => fetchSuggestions(query), 500);
    });

    // Close suggestions on outside click
    document.addEventListener('click', (e) => {
        if (!cityInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
            searchSuggestions.classList.add('hidden');
        }
    });

    locationBtn.addEventListener('click', handleGeolocation);
    unitCheckbox.addEventListener('change', toggleUnits);

    // Initial load
    const lastCity = favorites[0] || 'London';
    handleSearch(lastCity, false);
}

async function fetchSuggestions(query) {
    try {
        const response = await fetch(`https://nominatim.openstreetmap.org/search?city=${encodeURIComponent(query)}&format=json&addressdetails=1&limit=5`);
        const data = await response.json();
        renderSuggestions(data);
    } catch (err) {
        console.error('Suggestions fetch error:', err);
    }
}

function renderSuggestions(suggestions) {
    searchSuggestions.innerHTML = '';
    if (suggestions.length === 0) {
        searchSuggestions.classList.add('hidden');
        return;
    }

    suggestions.forEach(item => {
        const div = document.createElement('div');
        div.className = 'suggestion-item';
        const cityName = item.address.city || item.address.town || item.address.village || item.display_name.split(',')[0];
        const country = item.address.country;
        div.textContent = `${cityName}, ${country}`;
        div.addEventListener('click', () => {
            cityInput.value = cityName;
            searchSuggestions.classList.add('hidden');
            handleSearch(cityName);
        });
        searchSuggestions.appendChild(div);
    });
    searchSuggestions.classList.remove('hidden');
}

/**
 * Handle Search Logic - Try OpenWeatherMap first, fallback to wttr.in
 */
async function handleSearch(query, addToHistory = true) {
    const city = query.trim();
    if (!city) return;

    showStatus('loading');

    try {
        // Try OpenWeatherMap API first
        const weatherData = await fetchData('weather', { q: city, units: currentUnits });
        const forecastData = await fetchData('forecast', { q: city, units: currentUnits });

        displayWeather(weatherData);
        displayForecast(forecastData);

        if (addToHistory) updateHistory(weatherData.name);
        showStatus('content');
        currentCity = city;
    } catch (err) {
        // If OpenWeatherMap fails, try wttr.in as fallback
        try {
            const wttrData = await fetchWttrData(city);
            displayWttrWeather(wttrData, city);

            if (addToHistory) updateHistory(city);
            showStatus('content');
            currentCity = city;
        } catch (wttrErr) {
            showStatus('error', `Could not find weather for "${city}". Please check the city name and try again.`);
        }
    }
}

/**
 * Fetch from OpenWeatherMap
 */
async function fetchData(endpoint, params) {
    const searchParams = new URLSearchParams({
        ...params,
        appid: API_KEY
    });

    const response = await fetch(`${BASE_URL}/${endpoint}?${searchParams.toString()}`);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'API Error');
    }

    return data;
}

/**
 * Fetch from wttr.in (free, no API key needed)
 */
async function fetchWttrData(city) {
    const response = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);

    if (!response.ok) {
        throw new Error('City not found');
    }

    return await response.json();
}

/**
 * Display weather from wttr.in data
 */
function displayWttrWeather(data, cityName) {
    const current = data.current_condition[0];
    const location = data.nearest_area[0];
    const astronomy = data.weather[0].astronomy[0];

    // Convert temperature if needed
    let temp = parseInt(current.temp_C);
    let feelsLike = parseInt(current.FeelsLikeC);

    if (currentUnits === 'imperial') {
        temp = parseInt(current.temp_F);
        feelsLike = parseInt(current.FeelsLikeF);
    }

    // Header Info
    const country = location.country[0].value;
    cityNameEl.textContent = `${cityName}, ${country}`;
    currentDateEl.textContent = formatDate(Math.floor(Date.now() / 1000));

    // Weather icon mapping
    const weatherCode = current.weatherCode;
    const iconMap = getWeatherIcon(weatherCode);
    weatherIconEl.src = `https://openweathermap.org/img/wn/${iconMap}@4x.png`;

    // Temperature
    temperatureEl.textContent = temp;
    descriptionEl.textContent = current.weatherDesc[0].value.toLowerCase();

    // Details
    const tempUnit = currentUnits === 'metric' ? '°C' : '°F';
    const speedUnit = currentUnits === 'metric' ? 'km/h' : 'mph';
    const windSpeed = currentUnits === 'metric' ? current.windspeedKmph : current.windspeedMiles;
    const visibility = currentUnits === 'metric' ? current.visibility : Math.round(current.visibilityMiles);
    const visUnit = currentUnits === 'metric' ? 'km' : 'mi';

    feelsLikeEl.textContent = `${feelsLike}${tempUnit}`;
    humidityEl.textContent = `${current.humidity}%`;
    windSpeedEl.textContent = `${windSpeed} ${speedUnit}`;
    pressureEl.textContent = `${current.pressure} hPa`;
    document.getElementById('visibility').textContent = `${visibility} ${visUnit}`;
    document.getElementById('uvIndex').textContent = current.uvIndex || 'N/A';

    // Sunrise & Sunset
    document.getElementById('sunrise').textContent = formatTime(astronomy.sunrise);
    document.getElementById('sunset').textContent = formatTime(astronomy.sunset);

    // Display forecast
    displayWttrForecast(data.weather);

    // Dynamic Theme
    updateTheme(current.weatherDesc[0].value.toLowerCase());
}

/**
 * Display forecast from wttr.in
 */
function displayWttrForecast(forecastData) {
    forecastContainer.innerHTML = '';

    forecastData.slice(0, 5).forEach(day => {
        const date = new Date(day.date);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });

        let temp = currentUnits === 'metric' ? day.avgtempC : day.avgtempF;
        const weatherCode = day.hourly[4].weatherCode; // Midday weather
        const icon = getWeatherIcon(weatherCode);

        const forecastHTML = `
            <div class="forecast-item">
                <span class="day">${dayName}</span>
                <img src="https://openweathermap.org/img/wn/${icon}.png" alt="weather">
                <span class="temp">${temp}°</span>
            </div>
        `;
        forecastContainer.insertAdjacentHTML('beforeend', forecastHTML);
    });
}

/**
 * Map wttr.in weather codes to OpenWeatherMap icons
 */
function getWeatherIcon(code) {
    const iconMap = {
        '113': '01d', // Sunny
        '116': '02d', // Partly cloudy
        '119': '03d', // Cloudy
        '122': '04d', // Overcast
        '143': '50d', // Mist
        '176': '10d', // Patchy rain possible
        '179': '13d', // Patchy snow possible
        '182': '13d', // Patchy sleet possible
        '185': '13d', // Patchy freezing drizzle
        '200': '11d', // Thundery outbreaks possible
        '227': '13d', // Blowing snow
        '230': '13d', // Blizzard
        '248': '50d', // Fog
        '260': '50d', // Freezing fog
        '263': '09d', // Patchy light drizzle
        '266': '09d', // Light drizzle
        '281': '13d', // Freezing drizzle
        '284': '13d', // Heavy freezing drizzle
        '293': '10d', // Patchy light rain
        '296': '10d', // Light rain
        '299': '10d', // Moderate rain at times
        '302': '10d', // Moderate rain
        '305': '10d', // Heavy rain at times
        '308': '10d', // Heavy rain
        '311': '13d', // Light freezing rain
        '314': '13d', // Moderate or heavy freezing rain
        '317': '13d', // Light sleet
        '320': '13d', // Moderate or heavy sleet
        '323': '13d', // Patchy light snow
        '326': '13d', // Light snow
        '329': '13d', // Patchy moderate snow
        '332': '13d', // Moderate snow
        '335': '13d', // Patchy heavy snow
        '338': '13d', // Heavy snow
        '350': '13d', // Ice pellets
        '353': '10d', // Light rain shower
        '356': '10d', // Moderate or heavy rain shower
        '359': '10d', // Torrential rain shower
        '362': '13d', // Light sleet showers
        '365': '13d', // Moderate or heavy sleet showers
        '368': '13d', // Light snow showers
        '371': '13d', // Moderate or heavy snow showers
        '374': '13d', // Light showers of ice pellets
        '377': '13d', // Moderate or heavy showers of ice pellets
        '386': '11d', // Patchy light rain with thunder
        '389': '11d', // Moderate or heavy rain with thunder
        '392': '11d', // Patchy light snow with thunder
        '395': '11d'  // Moderate or heavy snow with thunder
    };

    return iconMap[code] || '01d';
}

/**
 * Handle Geolocation
 */
function handleGeolocation() {
    if (!navigator.geolocation) {
        return showStatus('error', 'Geolocation is not supported by your browser.');
    }

    showStatus('loading');
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const { latitude, longitude } = position.coords;
            try {
                // Try to get city name from coordinates
                const response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`);
                const data = await response.json();
                const city = data.city || data.locality || 'Unknown';

                handleSearch(city);
            } catch (err) {
                showStatus('error', 'Could not determine your location.');
            }
        },
        () => showStatus('error', 'Location access denied. Please search manually.')
    );
}

/**
 * Switch between Metric and Imperial
 */
function toggleUnits() {
    currentUnits = unitCheckbox.checked ? 'imperial' : 'metric';
    if (currentCity) handleSearch(currentCity, false);
}

/**
 * Display weather from OpenWeatherMap (original function)
 */
function displayWeather(data) {
    const { name, main, weather, wind, sys, dt, visibility } = data;
    const condition = weather[0].main.toLowerCase();

    cityNameEl.textContent = `${name}, ${sys.country}`;
    currentDateEl.textContent = formatDate(dt);

    weatherIconEl.src = `https://openweathermap.org/img/wn/${weather[0].icon}@4x.png`;
    temperatureEl.textContent = Math.round(main.temp);
    descriptionEl.textContent = weather[0].description;

    const tempUnit = currentUnits === 'metric' ? '°C' : '°F';
    const speedUnit = currentUnits === 'metric' ? 'km/h' : 'mph';
    const visUnit = currentUnits === 'metric' ? 'km' : 'mi';
    const visValue = currentUnits === 'metric' ? (visibility / 1000).toFixed(1) : (visibility / 1609).toFixed(1);

    feelsLikeEl.textContent = `${Math.round(main.feels_like)}${tempUnit}`;
    humidityEl.textContent = `${main.humidity}%`;
    windSpeedEl.textContent = `${Math.round(wind.speed * (currentUnits === 'metric' ? 3.6 : 1))} ${speedUnit}`;
    pressureEl.textContent = `${main.pressure} hPa`;

    document.getElementById('visibility').textContent = `${visValue} ${visUnit}`;
    document.getElementById('uvIndex').textContent = 'N/A'; // OWM needs a separate call for UV, setting to N/A for now

    // Sunrise & Sunset
    document.getElementById('sunrise').textContent = formatUnixTime(sys.sunrise);
    document.getElementById('sunset').textContent = formatUnixTime(sys.sunset);

    updateTheme(condition);
}

/**
 * Display forecast from OpenWeatherMap
 */
function displayForecast(data) {
    forecastContainer.innerHTML = '';
    const dailyData = data.list.filter(item => item.dt_txt.includes('12:00:00'));

    dailyData.forEach(item => {
        const dayName = new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' });
        const icon = item.weather[0].icon;
        const temp = Math.round(item.main.temp);

        const forecastHTML = `
            <div class="forecast-item">
                <span class="day">${dayName}</span>
                <img src="https://openweathermap.org/img/wn/${icon}.png" alt="weather">
                <span class="temp">${temp}°</span>
            </div>
        `;
        forecastContainer.insertAdjacentHTML('beforeend', forecastHTML);
    });
}

/**
 * UI State Management
 */
function showStatus(type, msg = '') {
    loadingState.classList.add('hidden');
    errorState.classList.add('hidden');
    weatherContent.classList.add('hidden');

    if (type === 'loading') loadingState.classList.remove('hidden');
    if (type === 'error') {
        errorState.classList.remove('hidden');
        errorMessage.textContent = msg.charAt(0).toUpperCase() + msg.slice(1);
    }
    if (type === 'content') weatherContent.classList.remove('hidden');
}

/**
 * LocalStorage Search History
 */
function updateHistory(city) {
    if (!favorites.includes(city)) {
        favorites.unshift(city);
        favorites = favorites.slice(0, 5);
        localStorage.setItem('weatherHistory', JSON.stringify(favorites));
        renderRecentSearches();
    }
}

function renderRecentSearches() {
    recentSearches.innerHTML = '';
    favorites.forEach(city => {
        const chip = document.createElement('span');
        chip.className = 'chip';
        chip.textContent = city;
        chip.addEventListener('click', () => {
            cityInput.value = city;
            handleSearch(city);
        });
        recentSearches.appendChild(chip);
    });
}

/**
 * Theme Manager
 */
function updateTheme(condition) {
    document.body.className = '';
    let themeClass = 'weather-default';

    if (condition.includes('clear') || condition.includes('sunny')) themeClass = 'weather-clear';
    else if (condition.includes('cloud')) themeClass = 'weather-clouds';
    else if (condition.includes('rain') || condition.includes('drizzle')) themeClass = 'weather-rain';
    else if (condition.includes('snow')) themeClass = 'weather-snow';
    else if (condition.includes('thunder')) themeClass = 'weather-thunderstorm';

    document.body.classList.add(themeClass);
}

/**
 * Utilities
 */
function formatDate(timestamp) {
    return new Date(timestamp * 1000).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric'
    });
}

function formatTime(timeStr) {
    // wttr.in returns time like "06:42 AM"
    return timeStr;
}

function formatUnixTime(timestamp) {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Kickoff
init();

