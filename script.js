// Live Clock Engine
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    const dateString = now.toLocaleDateString('en-GB'); // Formats as DD/MM/YYYY
    
    document.getElementById('live-clock').textContent = `${timeString} | ${dateString}`;
}
// Run clock immediately on load and refresh every second
updateClock();
setInterval(updateClock, 1000);

// DOM Elements
const searchForm = document.getElementById('search-form');
const cityInput = document.getElementById('city-input');
const displayArea = document.getElementById('weather-display');

searchForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const cityName = cityInput.value.trim();
    if (!cityName) return;

    // Show a loading state while fetching data
    displayArea.innerHTML = `<div class="welcome-text">Fetching weather data...</div>`;

    try {
        // Using a reliable, open-source keyless weather API proxy for seamless student deployment
        const response = await fetch(`https://wttr.in/${encodeURIComponent(cityName)}?format=j1`);
        
        if (!response.ok) {
            throw new Error("City not found or weather service is temporarily down.");
        }

        const data = await response.json();
        renderWeather(data, cityName);

    } catch (error) {
        // Render the clean red error text naturally inside the card frame
        displayArea.innerHTML = `<div class="error-text">${error.message}</div>`;
    }
});

// Generate and insert HTML layout structure for metrics results
function renderWeather(weatherData, searchedName) {
    // Extracting data fields from the open json payload structure
    const currentCondition = weatherData.current_condition[0];
    const nearestArea = weatherData.nearest_area[0];
    
    const tempC = currentCondition.temp_C;
    const humidity = currentCondition.humidity;
    const windSpeed = currentCondition.windspeedKmph;
    const desc = currentCondition.weatherDesc[0].value;
    
    // Capitalize the searched city name for display polish
    const displayName = searchedName.charAt(0).toUpperCase() + searchedName.slice(1);
    const country = nearestArea.country[0].value;

    displayArea.innerHTML = `
        <div class="weather-info">
            <h2>${displayName}, ${country}</h2>
            
            <div class="condition" style="margin-top: 15px; font-weight: 600;">☁️ ${desc}</div>
            
            <div class="temp-display">${tempC}°C</div>
            
            <div class="metrics-grid">
                <div class="metric-box">
                    <div class="metric-label">Humidity</div>
                    <div class="metric-value">💧 ${humidity}%</div>
                </div>
                <div class="metric-box">
                    <div class="metric-label">Wind Speed</div>
                    <div class="metric-value">💨 ${windSpeed} km/h</div>
                </div>
            </div>
        </div>
    `;
}