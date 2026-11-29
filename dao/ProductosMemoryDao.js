// DAO en memoria RAM: guarda los productos en un array. No sabe nada de HTTP ni de reglas de negocio.
class ProductosMemoryDao {
  #productos;
  #nextId;

  constructor(iniciales = []) {
    this.#productos = iniciales.map((p) => ({ ...p }));
    this.#nextId = this.#productos.reduce((max, p) => Math.max(max, p.id), 0) + 1;
  }

  async getAll() {
    return [...this.#productos];
  }

  async getById(id) {
    return this.#productos.find((p) => p.id === id) ?? null;
  }

  async save(data) {
    const nuevo = { id: this.#nextId++, ...data };
    this.#productos.push(nuevo);
    return nuevo;
  }

  async update(id, cambios) {
    const index = this.#productos.findIndex((p) => p.id === id);
    if (index === -1) return null;
    this.#productos[index] = { ...this.#productos[index], ...cambios, id };
    return this.#productos[index];
  }
}

export default ProductosMemoryDao;
