import getProductos from "./getProductos.js";
import getProductoById from "./getProductoById.js";
import createProducto from "./createProducto.js";
import updateProducto from "./updateProducto.js";

// Factory de casos de uso: recibe el DAO (inyección) y devuelve los casos listos para usar.
function makeProductoUseCases(dao) {
  return {
    getProductos: () => getProductos(dao),
    getProductoById: (id) => getProductoById(id, dao),
    createProducto: (data) => createProducto(data, dao),
    updateProducto: (id, cambios) => updateProducto(id, cambios, dao),
  };
}

export default makeProductoUseCases;
