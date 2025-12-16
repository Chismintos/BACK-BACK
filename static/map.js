console.log("Map JS cargado");



// Crear el mapa centrado en Ensenada
const map = L.map('map').setView([31.8667, -116.6000], 11);

// Capa base de OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Obtener panaderías desde la API
fetch('/api/panaderias')
    .then(response => response.json())
    .then(data => {
        data.forEach(p => {
            if (p.latitud && p.longitud) {
                L.marker([p.latitud, p.longitud])
                    .addTo(map)
                    .bindPopup(`
    <strong>${p.nombre}</strong><br>
    Lat: ${p.latitud}<br>
    Lon: ${p.longitud}
`);
            }
        });
    })
    .catch(error => console.error("Error cargando panaderías:", error));
