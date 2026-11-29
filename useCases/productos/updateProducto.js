import AppError from "../../errors/AppError.js";
import { validarProducto, crearProducto } from "../../models/Producto.js";

// Caso de uso: actualizar un producto (solo los campos enviados). 404 si no existe.
async function updateProducto(id, cambios, dao) {
  validarProducto(cambios, { parcial: true });

  const actualizado = await dao.update(id, crearProducto(cambios, { parcial: true }));
  if (!actualizado) throw new AppError(`No existe un producto con id ${id}`, 404);
  return actualizado;
}

export default updateProducto;
