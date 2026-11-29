// Schemas de Producto (como los de Zod de las clases 6-8, pero escritos a mano).
// Cada schema recibe el dato y devuelve { data } si es válido o { error } con el motivo.

export const CATEGORIAS = ["ALMACEN", "BEBIDA", "LIMPIEZA"];

// Expresiones regulares reutilizables (se ajustan según la consigna)
export const REGEX = {
  numerico: /^\d+$/, // id autoincremental: "1", "25"
  alfanumerico8: /^[A-Za-z0-9]{8}$/, // ej: "SEN4A9X1"
};

// Reglas por campo: cada una devuelve un mensaje de error o null
const reglas = {
  nombre: (v) => (typeof v === "string" && v.trim() !== "" ? null : "nombre: debe ser un texto no vacío"),
  categoria: (v) => (CATEGORIAS.includes(v) ? null : `categoria: debe ser una de ${CATEGORIAS.join(", ")}`),
  precio: (v) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? null : "precio: debe ser un número mayor o igual a 0"),
  stock: (v) => (Number.isInteger(v) && v >= 0 ? null : "stock: debe ser un entero mayor o igual a 0"),
};

// Valida los campos pedidos y devuelve solo esos (descarta lo que sobre en el body)
function validarCampos(body, { parcial }) {
  const data = {};
  for (const [campo, regla] of Object.entries(reglas)) {
    if (parcial && body[campo] === undefined) continue;
    const error = regla(body[campo]);
    if (error) return { error };
    data[campo] = typeof body[campo] === "string" ? body[campo].trim() : body[campo];
  }
  if (Object.keys(data).length === 0) return { error: "No se envió ningún campo para actualizar" };
  return { data };
}

// POST /productos: todos los campos obligatorios
export const createProductoSchema = (body) => validarCampos(body, { parcial: false });

// PUT /productos/:id: solo se validan los campos que vienen
export const updateProductoSchema = (body) => validarCampos(body, { parcial: true });

// /productos/:id: el id tiene que ser numérico
export const productoIdParamSchema = (params) =>
  REGEX.numerico.test(params.id) ? { data: params } : { error: `id inválido: ${params.id}` };
