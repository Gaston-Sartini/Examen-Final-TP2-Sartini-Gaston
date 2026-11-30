import DronesMemoryDao from "./DronesMemoryDao.js";
import ZonasMemoryDao from "./ZonasMemoryDao.js";

// Factory de DAOs: único lugar que decide qué implementación se usa (hoy, memoria RAM).
// Si mañana hay una base de datos, solo cambia este archivo.

// Los drones arrancan vacíos: se registran con su primer reporte.
export function getDronesDao() {
  return new DronesMemoryDao();
}

// Las zonas salen del listado fijo de dao/data/zonas.js
export function getZonasDao() {
  return new ZonasMemoryDao();
}
