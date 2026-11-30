// DAO en memoria RAM: guarda el último reporte de cada dron.
class DronesMemoryDao {
  #drones;

  constructor(iniciales = []) {
    this.#drones = iniciales.map((d) => ({ ...d }));
  }

  // Devuelve copias: quien las reciba no puede modificar los drones guardados
  async getAll() {
    return this.#drones.map((d) => ({ ...d }));
  }

  // Upsert: si el dron ya existe lo pisa con el nuevo reporte, si no lo agrega.
  // Devuelve { creado: true } si era nuevo y { creado: false } si se actualizó.
  async upsert(dron) {
    const index = this.#drones.findIndex((d) => d.id === dron.id);
    if (index === -1) {
      this.#drones.push({ ...dron });
      return { creado: true };
    }
    this.#drones[index] = { ...dron };
    return { creado: false };
  }
}

export default DronesMemoryDao;
