// Caso de uso: listar todos los drones con su último reporte (GET /drones)
async function getDrones(dronesDao) {
  return dronesDao.getAll();
}

export default getDrones;
