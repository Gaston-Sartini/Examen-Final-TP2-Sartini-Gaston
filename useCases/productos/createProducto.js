import { validarProducto, crearProducto } from "../../models/Producto.js";

// Caso de uso: crear un producto. Valida con el modelo y lo guarda.
async function createProducto(data, dao) {
  validarProducto(data);
  return dao.save(crearProducto(data));
}

export default createProducto;
