import ProductosMemoryDao from "../dao/ProductosMemoryDao.js";

// Factory de DAOs: único lugar que decide qué implementación se usa (hoy, memoria RAM).
const productosIniciales = [
  { id: 1, nombre: "Yerba", categoria: "ALMACEN", precio: 2500, stock: 10 },
  { id: 2, nombre: "Agua", categoria: "BEBIDA", precio: 900, stock: 25 },
];

export function getProductosDao() {
  return new ProductosMemoryDao(productosIniciales);
}
