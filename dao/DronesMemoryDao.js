// DAO en memoria RAM: guarda cada dron con su último reporte. No sabe nada de HTTP ni de reglas de negocio.
class DronesMemoryDao {
  #drones;

  constructor(iniciales = []) {
    this.#drones = iniciales.map((d) => ({ ...d }));
  }

  async getAll() {
    return [...this.#drones];
  }

  // Upsert: si el dron ya existe lo pisa con el nuevo reporte, si no lo agrega
  async upsert(dron) {
    const index = this.#drones.findIndex((d) => d.id === dron.id);
    if (index === -1) {
      this.#drones.push({ ...dron });
    } else {
      this.#drones[index] = { ...dron };
    }
    return { ...dron };
  }
}

export default DronesMemoryDao;
