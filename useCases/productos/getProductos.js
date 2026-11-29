// Caso de uso: listar todos los productos
async function getProductos(dao) {
  return dao.getAll();
}

export default getProductos;
