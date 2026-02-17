/**
 * SkyCast Weather App - Demo Version with Mock Data
 * This version works without an API key for demonstration purposes
 */

// Mock data for demonstration
const MOCK_DATA = {
    'London': {
        weather: {
            name: 'London',
            main: { temp: 15, feels_like: 13, humidity: 72, pressure: 1013 },
            weather: [{ main: 'Clouds', description: 'broken clouds', icon: '04d' }],
            wind: { speed: 4.5 },
            sys: { country: 'GB' },
            dt: Math.floor(Date.now() / 1000)
        },
        forecast: {
            list: [
                { dt: Date.now() / 1000 + 86400 * 1, dt_txt: '2024-01-01 12:00:00', main: { temp: 14 }, weather: [{ icon: '03d' }] },
                { dt: Date.now() / 1000 + 86400 * 2, dt_txt: '2024-01-02 12:00:00', main: { temp: 16 }, weather: [{ icon: '02d' }] },
                { dt: Date.now() / 1000 + 86400 * 3, dt_txt: '2024-01-03 12:00:00', main: { temp: 13 }, weather: [{ icon: '10d' }] },
                { dt: Date.now() / 1000 + 86400 * 4, dt_txt: '2024-01-04 12:00:00', main: { temp: 15 }, weather: [{ icon: '04d' }] },
                { dt: Date.now() / 1000 + 86400 * 5, dt_txt: '2024-01-05 12:00:00', main: { temp: 17 }, weather: [{ icon: '01d' }] }
            ]
        }
    },
    'New York': {
        weather: {
            name: 'New York',
            main: { temp: 8, feels_like: 5, humidity: 65, pressure: 1015 },
            weather: [{ main: 'Clear', description: 'clear sky', icon: '01d' }],
            wind: { speed: 3.2 },
            sys: { country: 'US' },
            dt: Math.floor(Date.now() / 1000)
        },
        forecast: {
            list: [
                { dt: Date.now() / 1000 + 86400 * 1, dt_txt: '2024-01-01 12:00:00', main: { temp: 9 }, weather: [{ icon: '01d' }] },
                { dt: Date.now() / 1000 + 86400 * 2, dt_txt: '2024-01-02 12:00:00', main: { temp: 11 }, weather: [{ icon: '02d' }] },
                { dt: Date.now() / 1000 + 86400 * 3, dt_txt: '2024-01-03 12:00:00', main: { temp: 7 }, weather: [{ icon: '03d' }] },
                { dt: Date.now() / 1000 + 86400 * 4, dt_txt: '2024-01-04 12:00:00', main: { temp: 10 }, weather: [{ icon: '04d' }] },
                { dt: Date.now() / 1000 + 86400 * 5, dt_txt: '2024-01-05 12:00:00', main: { temp: 12 }, weather: [{ icon: '01d' }] }
            ]
        }
    },
    'Tokyo': {
        weather: {
            name: 'Tokyo',
            main: { temp: 18, feels_like: 17, humidity: 58, pressure: 1018 },
            weather: [{ main: 'Clear', description: 'clear sky', icon: '01d' }],
            wind: { speed: 2.8 },
            sys: { country: 'JP' },
            dt: Math.floor(Date.now() / 1000)
        },
        forecast: {
            list: [
                { dt: Date.now() / 1000 + 86400 * 1, dt_txt: '2024-01-01 12:00:00', main: { temp: 19 }, weather: [{ icon: '01d' }] },
                { dt: Date.now() / 1000 + 86400 * 2, dt_txt: '2024-01-02 12:00:00', main: { temp: 20 }, weather: [{ icon: '02d' }] },
                { dt: Date.now() / 1000 + 86400 * 3, dt_txt: '2024-01-03 12:00:00', main: { temp: 17 }, weather: [{ icon: '10d' }] },
                { dt: Date.now() / 1000 + 86400 * 4, dt_txt: '2024-01-04 12:00:00', main: { temp: 18 }, weather: [{ icon: '03d' }] },
                { dt: Date.now() / 1000 + 86400 * 5, dt_txt: '2024-01-05 12:00:00', main: { temp: 21 }, weather: [{ icon: '01d' }] }
            ]
        }
    },
    'Paris': {
        weather: {
            name: 'Paris',
            main: { temp: 12, feels_like: 10, humidity: 68, pressure: 1012 },
            weather: [{ main: 'Rain', description: 'light rain', icon: '10d' }],
            wind: { speed: 5.1 },
            sys: { country: 'FR' },
            dt: Math.floor(Date.now() / 1000)
        },
        forecast: {
            list: [
                { dt: Date.now() / 1000 + 86400 * 1, dt_txt: '2024-01-01 12:00:00', main: { temp: 13 }, weather: [{ icon: '10d' }] },
                { dt: Date.now() / 1000 + 86400 * 2, dt_txt: '2024-01-02 12:00:00', main: { temp: 14 }, weather: [{ icon: '04d' }] },
                { dt: Date.now() / 1000 + 86400 * 3, dt_txt: '2024-01-03 12:00:00', main: { temp: 11 }, weather: [{ icon: '10d' }] },
                { dt: Date.now() / 1000 + 86400 * 4, dt_txt: '2024-01-04 12:00:00', main: { temp: 15 }, weather: [{ icon: '02d' }] },
                { dt: Date.now() / 1000 + 86400 * 5, dt_txt: '2024-01-05 12:00:00', main: { temp: 16 }, weather: [{ icon: '01d' }] }
            ]
        }
    },
    'Dubai': {
        weather: {
            name: 'Dubai',
            main: { temp: 28, feels_like: 30, humidity: 45, pressure: 1010 },
            weather: [{ main: 'Clear', description: 'clear sky', icon: '01d' }],
            wind: { speed: 4.2 },
            sys: { country: 'AE' },
            dt: Math.floor(Date.now() / 1000)
        },
        forecast: {
            list: [
                { dt: Date.now() / 1000 + 86400 * 1, dt_txt: '2024-01-01 12:00:00', main: { temp: 29 }, weather: [{ icon: '01d' }] },
                { dt: Date.now() / 1000 + 86400 * 2, dt_txt: '2024-01-02 12:00:00', main: { temp: 30 }, weather: [{ icon: '01d' }] },
                { dt: Date.now() / 1000 + 86400 * 3, dt_txt: '2024-01-03 12:00:00', main: { temp: 27 }, weather: [{ icon: '02d' }] },
                { dt: Date.now() / 1000 + 86400 * 4, dt_txt: '2024-01-04 12:00:00', main: { temp: 28 }, weather: [{ icon: '01d' }] },
                { dt: Date.now() / 1000 + 86400 * 5, dt_txt: '2024-01-05 12:00:00', main: { temp: 31 }, weather: [{ icon: '01d' }] }
            ]
        }
    }
};

// DOM Elements
const cityInput = document.getElementById('cityInput');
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
let currentUnits = 'metric'; // metric = Celsius, imperial = Fahrenheit
let favorites = JSON.parse(localStorage.getItem('weatherHistory')) || [];

/**
 * Initialization
 */
function init() {
    renderRecentSearches();

    searchBtn.addEventListener('click', () => handleSearch(cityInput.value));
    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch(cityInput.value);
    });

    locationBtn.addEventListener('click', handleGeolocation);
    unitCheckbox.addEventListener('change', toggleUnits);

    // Initial load: Default to London or last searched
    const lastCity = favorites[0] || 'London';
    handleSearch(lastCity, false);
}

/**
 * Handle Search Logic
 */
async function handleSearch(query, addToHistory = true) {
    const city = query.trim();
    if (!city) return;

    showStatus('loading');

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    try {
        // Find city in mock data (case insensitive)
        const cityKey = Object.keys(MOCK_DATA).find(
            key => key.toLowerCase() === city.toLowerCase()
        );

        if (!cityKey) {
            throw new Error(`City "${city}" not found. Try: London, New York, Tokyo, Paris, or Dubai`);
        }

        const mockCity = MOCK_DATA[cityKey];

        // Convert temperatures if needed
        const weatherData = convertTemperatures(mockCity.weather, currentUnits);
        const forecastData = {
            list: mockCity.forecast.list.map(item => convertTemperatures(item, currentUnits))
        };

        displayWeather(weatherData);
        displayForecast(forecastData);

        if (addToHistory) updateHistory(weatherData.name);

        showStatus('content');
        currentCity = city;
    } catch (err) {
        showStatus('error', err.message);
    }
}

/**
 * Convert temperatures based on units
 */
function convertTemperatures(data, units) {
    const converted = JSON.parse(JSON.stringify(data)); // Deep clone

    if (units === 'imperial') {
        // Convert Celsius to Fahrenheit
        converted.main.temp = (data.main.temp * 9 / 5) + 32;
        if (data.main.feels_like) {
            converted.main.feels_like = (data.main.feels_like * 9 / 5) + 32;
        }
    }

    return converted;
}

/**
 * Handle Geolocation
 */
function handleGeolocation() {
    showStatus('error', 'Geolocation is disabled in demo mode. Try searching: London, New York, Tokyo, Paris, or Dubai');
}

/**
 * Switch between Metric and Imperial
 */
function toggleUnits() {
    currentUnits = unitCheckbox.checked ? 'imperial' : 'metric';
    if (currentCity) handleSearch(currentCity, false);
}

/**
 * Update UI with Current Weather
 */
function displayWeather(data) {
    const { name, main, weather, wind, sys, dt } = data;
    const condition = weather[0].main.toLowerCase();

    // Header Info
    cityNameEl.textContent = `${name}, ${sys.country}`;
    currentDateEl.textContent = formatDate(dt);

    // Icon & Temp
    weatherIconEl.src = `https://openweathermap.org/img/wn/${weather[0].icon}@4x.png`;
    temperatureEl.textContent = Math.round(main.temp);
    descriptionEl.textContent = weather[0].description;

    // Details
    const tempUnit = currentUnits === 'metric' ? '°C' : '°F';
    const speedUnit = currentUnits === 'metric' ? 'km/h' : 'mph';

    feelsLikeEl.textContent = `${Math.round(main.feels_like)}${tempUnit}`;
    humidityEl.textContent = `${main.humidity}%`;
    windSpeedEl.textContent = `${Math.round(wind.speed * (currentUnits === 'metric' ? 3.6 : 1))} ${speedUnit}`;
    pressureEl.textContent = `${main.pressure} hPa`;

    // Dynamic Theme
    updateTheme(condition);
}

/**
 * Update UI with Forecast
 */
function displayForecast(data) {
    forecastContainer.innerHTML = '';

    data.list.forEach(item => {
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
        favorites = favorites.slice(0, 5); // Keep last 5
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
    document.body.className = ''; // Reset
    let themeClass = 'weather-default';

    if (condition.includes('clear')) themeClass = 'weather-clear';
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

// Kickoff
init();
