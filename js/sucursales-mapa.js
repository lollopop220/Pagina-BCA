/* ==========================================================
   sucursales-mapa.js  |  Mapa Leaflet + tarjetas + filtros
   Los datos están aquí: para agregar una sucursal, copia un bloque.
   ========================================================== */

const ubicaciones = [
  {
    nombre: "San José Centro",
    tipo: "sucursal",
    etiqueta: "Sucursal Principal",
    provincia: "San José",
    // AJUSTAR: verificar en Google Maps (clic derecho en el punto > copiar coordenadas)
    lat: 9.9327, lng: -84.0795,
    direccion: "Av. Central, calles 1 y 3, San José.",
    horario: "Lunes a viernes de 8:00 a 16:30. Sábados de 8:00 a 12:00.",
    servicios: "Plataforma de servicios, cajas, cajero 24/7, cambio de moneda."
  },
  {
    nombre: "Cajero Alajuela Mall",
    tipo: "cajero",
    etiqueta: "Cajero 24/7",
    provincia: "Alajuela",
    // AJUSTAR: verificar en Google Maps
    lat: 10.0165, lng: -84.2150,
    direccion: "Centro Comercial Plaza Real, Alajuela.",
    horario: "Abierto 24 horas todos los días.",
    servicios: "Retiros, depósitos, consulta de saldo."
  },
  {
    nombre: "Heredia Centro",
    tipo: "sucursal",
    etiqueta: "Sucursal",
    provincia: "Heredia",
    // AJUSTAR: verificar en Google Maps
    lat: 9.9995, lng: -84.1168,
    direccion: "Costado norte del Parque Central de Heredia.",
    horario: "Lunes a viernes de 8:30 a 16:00.",
    servicios: "Préstamos, cuentas, atención al cliente."
  }
];

// Mapa centrado en el Valle Central
const mapa = L.map("mapa-sucursales").setView([9.99, -84.12], 10);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap"
}).addTo(mapa);

const capaMarcadores = L.layerGroup().addTo(mapa);
const lista = document.getElementById("lista-sucursales");
const sinResultados = document.getElementById("sin-resultados");

function filtrar() {
  const provincia = document.getElementById("filtro-provincia").value;
  const tipo = document.getElementById("filtro-tipo").value;

  return ubicaciones.filter(u =>
    (provincia === "todas" || u.provincia === provincia) &&
    (tipo === "todos" || u.tipo === tipo)
  );
}

function pintar() {
  const visibles = filtrar();

  // Marcadores
  capaMarcadores.clearLayers();
  visibles.forEach(u => {
    L.marker([u.lat, u.lng])
      .bindPopup(`<strong>${u.nombre}</strong><br>${u.direccion}`)
      .addTo(capaMarcadores);
  });

  // Tarjetas
  lista.innerHTML = "";
  visibles.forEach(u => {
    const clase = u.tipo === "cajero" ? "suc-etiqueta suc-etiqueta--cajero" : "suc-etiqueta";
    const li = document.createElement("li");
    li.className = "suc-tarjeta";
    li.innerHTML = `
      <span class="${clase}">${u.etiqueta}</span>
      <h3>${u.nombre}</h3>
      <p><strong>Dirección:</strong> ${u.direccion}</p>
      <p><strong>Horario:</strong> ${u.horario}</p>
      <p><strong>Servicios:</strong> ${u.servicios}</p>
      <button type="button" class="btn btn-borde suc-ver-mapa">Ver en el mapa</button>
    `;
    li.querySelector(".suc-ver-mapa").addEventListener("click", () => {
      mapa.setView([u.lat, u.lng], 16);
    });
    lista.appendChild(li);
  });

  sinResultados.hidden = visibles.length > 0;

  // Ajustar la vista a los marcadores visibles
  if (visibles.length > 0) {
    const bordes = L.latLngBounds(visibles.map(u => [u.lat, u.lng]));
    mapa.fitBounds(bordes, { padding: [40, 40], maxZoom: 14 });
  }
}

document.getElementById("filtros").addEventListener("submit", e => {
  e.preventDefault();
  pintar();
});

pintar();