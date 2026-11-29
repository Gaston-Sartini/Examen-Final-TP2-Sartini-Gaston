// Caso de uso: crear un producto.
// El formato ya lo validó el schema; acá irían las reglas de negocio (ej: nombre repetido -> 409).
async function createProducto(data, dao) {
  return dao.save(data);
}

export default createProducto;
