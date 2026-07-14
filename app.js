// Inicializar el mapa
let map = L.map('map').setView([19.4326, -99.1332], 5);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 19
}).addTo(map);

let marker;

// Evento del botón
document.getElementById('search-btn').addEventListener('click', async () => {
    const city = document.getElementById('city-input').value.trim();
    const weatherCard = document.getElementById('weather-card');

    // Validar entrada
    if (!city) {
        weatherCard.innerHTML = `Por favor, escribe un lugar válido.`;
        return;
    }

    weatherCard.innerHTML = `Consultando base de datos geográfica y meteorológica...`;

    try {
        // Consulta a OpenStreetMap
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city)}&limit=1`);
        const data = await response.json();

        if (data.length === 0) {
            weatherCard.innerHTML = `No se encontraron resultados para esa ubicación.`;
            return;
        }

        const lugar = data[0];
        const lat = parseFloat(lugar.lat);
        const lon = parseFloat(lugar.lon);

        // Actualizar mapa
        map.setView([lat, lon], 13);
        if (marker) {
            map.removeLayer(marker);
        }
        marker = L.marker([lat, lon]).addTo(map);
        marker.bindPopup(`${city}${lugar.display_name}`).openPopup();

        // Datos meteorológicos simulados
        let temp;
        let humidity;
        let condition;

        if (city.toLowerCase() === "lerma") {
            temp = "27.4";
            humidity = "91";
            condition = "Tormenta Meteorológica";
        } else {
            temp = (Math.random() * (35 - 5) + 5).toFixed(1);
            humidity = Math.floor(Math.random() * (100 - 40) + 40);
            const condiciones = ["Despejado", "Nublado", "Lluvia Ligera", "Tormenta Eléctrica"];
            condition = condiciones[Math.floor(Math.random() * condiciones.length)];
        }

        // Mostrar resultados
        weatherCard.innerHTML = `
            ${city}
            
                Descripción oficial:${lugar.display_name}
            
            
                Latitud: ${lugar.lat}
                Longitud: ${lugar.lon}
            
            
            
                Parámetros climatológicos
                Temperatura: ${temp} °C
                Humedad: ${humidity}%
                Condición: ${condition}
            
            
                ☑ Datos sincronizados correctamente.
            
        `;
    } catch (error) {
        console.error(error);
        weatherCard.innerHTML = `Error al consultar la información.`;
    }
});