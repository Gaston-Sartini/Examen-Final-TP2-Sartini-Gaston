import AppError from "../../errors/AppError.js";

// Caso de uso: actualizar un producto (solo los campos enviados). 404 si no existe.
async function updateProducto(id, cambios, dao) {
  const actualizado = await dao.update(id, cambios);
  if (!actualizado) throw new AppError(`No existe un producto con id ${id}`, 404);
  return actualizado;
}

export default updateProducto;
