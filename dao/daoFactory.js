import DronesMemoryDao from "./DronesMemoryDao.js";
import ZonasMemoryDao from "./ZonasMemoryDao.js";

// Factory de DAOs: único lugar que decide qué implementación se usa (hoy, memoria RAM).

// Listado fijo (hardcodeado) de zonas restringidas: son datos, así que viven en la capa de persistencia.
const zonasIniciales = [
  { idZona: "Z01", nombre: "Helipuerto", latitud: -34.6037, longitud: -58.3816, alturaMaxima: 150 },
  { idZona: "Z02", nombre: "Hospital", latitud: -34.606, longitud: -58.385, alturaMaxima: 100 },
  { idZona: "Z03", nombre: "Central eléctrica", latitud: -34.6095, longitud: -58.392, alturaMaxima: 120 },
  { idZona: "Z04", nombre: "Predio de seguridad", latitud: -34.5982, longitud: -58.3731, alturaMaxima: 80 },
];

// Los drones arrancan vacíos: se registran con su primer reporte.
export function getDronesDao() {
  return new DronesMemoryDao();
}

export function getZonasDao() {
  return new ZonasMemoryDao(zonasIniciales);
}
