import AppError from "../../errors/AppError.js";

// Caso de uso: buscar un producto por id. Si no existe -> 404
async function getProductoById(id, dao) {
  const producto = await dao.getById(id);
  if (!producto) throw new AppError(`No existe un producto con id ${id}`, 404);
  return producto;
}

export default getProductoById;
