import { getCoordinates, getWeather, translateWeather } from './api.js';

const btn = document.getElementById("searchBtn");
const input = document.getElementById("cityInput");
const results = document.getElementById("results");

btn.addEventListener("click", async () => {
    const city = input.value.trim();

    if (!city) return;

    try {
        const { lat, lon } = await getCoordinates(city);
        const weather = await getWeather(lat, lon);

        const description = translateWeather(weather.weathercode);

        renderResult(city, weather, description);

    } catch (err) {
        showError(err.message);
    }
});

function renderResult(city, weather, description) {
    const div = document.createElement("div");
    div.className = "result";

    div.innerHTML = `
        <h3>${city}</h3>
        <p>🌡 ${weather.temperature} °C</p>
        <p>💨 ${weather.windspeed} km/h</p>
        <p>☁️ ${description}</p>
    `;

    results.prepend(div);
}

function showError(msg) {
    const div = document.createElement("div");
    div.className = "result";
    div.innerHTML = `<p>❌ ${msg}</p>`;
    results.prepend(div);
}