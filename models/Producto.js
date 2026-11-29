import AppError from "../errors/AppError.js";

// Modelo: define la forma de un producto y sus reglas de validación (es parte del negocio).
export const CATEGORIAS = ["ALMACEN", "BEBIDA", "LIMPIEZA"];

// Valida los campos. Con parcial = true (PUT) solo valida los que vienen.
export function validarProducto(data, { parcial = false } = {}) {
  const { nombre, categoria, precio, stock } = data;

  if (!parcial || nombre !== undefined) {
    if (typeof nombre !== "string" || nombre.trim() === "") {
      throw new AppError("nombre: debe ser un texto no vacío", 400);
    }
  }
  if (!parcial || categoria !== undefined) {
    if (!CATEGORIAS.includes(categoria)) {
      throw new AppError(`categoria: debe ser una de ${CATEGORIAS.join(", ")}`, 400);
    }
  }
  if (!parcial || precio !== undefined) {
    if (typeof precio !== "number" || !Number.isFinite(precio) || precio < 0) {
      throw new AppError("precio: debe ser un número mayor o igual a 0", 400);
    }
  }
  if (!parcial || stock !== undefined) {
    if (!Number.isInteger(stock) || stock < 0) {
      throw new AppError("stock: debe ser un entero mayor o igual a 0", 400);
    }
  }
}

// Arma el objeto solo con los campos del modelo (descarta lo que sobre en el body).
// Con parcial = true devuelve solo los campos que vinieron (para el PUT).
export function crearProducto(data, { parcial = false } = {}) {
  const producto = {
    nombre: typeof data.nombre === "string" ? data.nombre.trim() : data.nombre,
    categoria: data.categoria,
    precio: data.precio,
    stock: data.stock,
  };
  if (!parcial) return producto;
  return Object.fromEntries(Object.entries(producto).filter(([, valor]) => valor !== undefined));
}
