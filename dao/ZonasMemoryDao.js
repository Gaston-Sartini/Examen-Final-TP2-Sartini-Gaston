import zonasFijas from "./data/zonas.js";

// DAO en memoria RAM de las zonas restringidas. El listado es fijo: solo se lee.
class ZonasMemoryDao {
  #zonas;

  constructor(iniciales = zonasFijas) {
    this.#zonas = iniciales.map((z) => ({ ...z }));
  }

  // Devuelve copias: quien las reciba no puede modificar las zonas guardadas
  async getAll() {
    return this.#zonas.map((z) => ({ ...z }));
  }
}

export default ZonasMemoryDao;
