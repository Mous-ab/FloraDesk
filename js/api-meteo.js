// Recuperer les coordonnees de la ville via geocoding
export async function getCoordinates(cityName) {
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=fr&format=json`);

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("Ville introuvable. Verifiez l'orthographe.");
    }

    return {
        lat: data.results[0].latitude,
        lon: data.results[0].longitude,
        name: data.results[0].name,
        country: data.results[0].country
    };
}

// Recuperer la meteo actuelle via Forecast
export async function getWeather(lat, lon) {
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature,windspeed,precipitation`);

    if (!response.ok) {
        throw new Error("Erreur lors de la récupération météo");
    }

    const data = await response.json();

    return data.current;
}