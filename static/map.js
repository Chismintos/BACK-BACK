console.log("Map JS cargado");



// Variables
let map;
let markers = [];
let allPanaderias = [];
let selectedMarker = null;
let radioCircle = null;
let placingPoint = false;
let mostrandoTodas = false;


// MAPA
map = L.map('map').setView([31.8659, -116.5964], 12);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: 'Leaflet | © OpenStreetMap contributors'
}).addTo(map);

// Cargar panaderías
fetch('/api/panaderias')
    .then(res => res.json())
    .then(data => {
        allPanaderias = data;
    });

// ACTIVAR MONITO
function activarMonito() {
    placingPoint = true;
    alert("Haz clic en el mapa para colocar el punto");
}

// CLICK MAPA
map.on('click', e => {
    if (!placingPoint) return;

    colocarPunto(e.latlng.lat, e.latlng.lng);
    placingPoint = false;
});

// USAR UBICACIÓN
function usarMiUbicacion() {
    if (!navigator.geolocation) {
        alert("Tu navegador no soporta geolocalización");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        pos => {
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;

            console.log("Ubicación obtenida:", lat, lon);

            colocarPunto(lat, lon);
            map.setView([lat, lon], 14);
        },
        err => {
            console.error("Error de geolocalización:", err);

            switch (err.code) {
                case err.PERMISSION_DENIED:
                    alert("Permiso de ubicación denegado");
                    break;
                case err.POSITION_UNAVAILABLE:
                    alert("Ubicación no disponible");
                    break;
                case err.TIMEOUT:
                    alert("Tiempo de espera agotado");
                    break;
                default:
                    alert("Error desconocido al obtener ubicación");
            }
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}

// COLOCAR PUNTO
function colocarPunto(lat, lon) {
    if (selectedMarker) map.removeLayer(selectedMarker);
    if (radioCircle) map.removeLayer(radioCircle);

    selectedMarker = L.marker([lat, lon]).addTo(map);
    selectedMarker.lat = lat;
    selectedMarker.lon = lon;
}

// BUSCAR
function buscarCercanas() {
    if (!selectedMarker) {
        alert("Selecciona un punto primero");
        return;
    }

    limpiarMarcadores();
    document.getElementById('resultados').innerHTML = "";

    const radio = parseInt(document.getElementById('radioInput').value);

    radioCircle = L.circle(
        [selectedMarker.lat, selectedMarker.lon],
        {
            radius: radio,
            color: '#2563eb',
            fillColor: '#3b82f6',
            fillOpacity: 0.15
        }
    ).addTo(map);

    const cercanas = allPanaderias
        .map(p => ({
            ...p,
            distancia: distancia(
                selectedMarker.lat,
                selectedMarker.lon,
                p.latitud,
                p.longitud
            )
        }))
        .filter(p => p.distancia <= radio)
        .sort((a, b) => a.distancia - b.distancia);

    mostrarResultados(cercanas);
    mostrarEnMapa(cercanas);
}

// RESULTADOS
function mostrarResultados(lista) {
    const cont = document.getElementById('resultados');

    if (lista.length === 0) {
        cont.innerHTML = "<p>No se encontraron panaderías.</p>";
        return;
    }

    lista.forEach((p, i) => {
        cont.innerHTML += `
            <div class="card">
                <strong>#${i + 1} ${p.nombre}</strong><br>
                ${Math.round(p.distancia)} metros
            </div>
        `;
    });
}

// MARCADORES
function mostrarEnMapa(lista) {
    lista.forEach((p, i) => {
        const m = L.marker([p.latitud, p.longitud])
            .addTo(map)
            .bindPopup(`<strong>#${i + 1} ${p.nombre}</strong>`);

        markers.push(m);
    });
}

// LIMPIAR
function limpiarMarcadores() {
    markers.forEach(m => map.removeLayer(m));
    markers = [];
}

// DISTANCIA (Haversine)
function distancia(lat1, lon1, lat2, lon2) {
    const R = 6371000;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) ** 2;

    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function mostrarTodas() {
    limpiarMarcadores();

    if (radioCircle) {
        map.removeLayer(radioCircle);
        radioCircle = null;
    }

    mostrandoTodas = !mostrandoTodas;

    if (!mostrandoTodas) return;

    allPanaderias.forEach(p => {
        if (!p.latitud || !p.longitud) return;

        const m = L.marker([p.latitud, p.longitud])
            .addTo(map)
            .bindPopup(p.nombre);

        markers.push(m);
    });
}
