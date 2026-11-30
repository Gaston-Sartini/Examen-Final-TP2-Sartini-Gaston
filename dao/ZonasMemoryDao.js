// DAO en memoria RAM de las zonas restringidas. El listado es fijo: solo se lee.
class ZonasMemoryDao {
  #zonas;

  constructor(iniciales = []) {
    this.#zonas = iniciales.map((z) => ({ ...z }));
  }

  async getAll() {
    return [...this.#zonas];
  }
}

export default ZonasMemoryDao;
