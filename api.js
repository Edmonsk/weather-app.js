export async function getCoordinates(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;
    
    const res = await fetch(url);
    const data = await res.json();

    if (!data.results) throw new Error("Ciudad no encontrada");

    return {
        lat: data.results[0].latitude,
        lon: data.results[0].longitude
    };
}

export async function getWeather(lat, lon) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

    const res = await fetch(url);
    const data = await res.json();

    if (!data.current_weather) throw new Error("Error clima");

    const cw = data.current_weather;

    return {
        temperature: cw.temperature,
        windspeed: cw.windspeed,
        weathercode: cw.weathercode
    };
}

export function translateWeather(code) {
    if (code === 0) return "Despejado";
    if (code < 3) return "Parcialmente nublado";
    return "Nublado";
}