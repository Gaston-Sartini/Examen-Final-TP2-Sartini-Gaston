import AppError from "../errors/AppError.js";

/**
 * Middleware factory para validar req.body o req.params con un schema (sin Zod).
 * Un schema es una función que devuelve { data } si el dato es válido o { error } si no.
 * Uso igual que en clase: validate(createDronSchema)
 * "extra" (opcional) son campos que se suman a la respuesta de error: validate(schema, "body", { guardado: false })
 */
function validate(schema, target = "body", extra = {}) {
  return (req, res, next) => {
    const valor = req[target];
    if (target === "body" && (!valor || typeof valor !== "object" || Array.isArray(valor))) {
      return next(new AppError("El body debe ser un objeto JSON", 400, extra));
    }

    const result = schema(valor);
    if (result.error) return next(new AppError(result.error, 400, extra));

    if (target === "body") req.body = result.data; // el controller recibe el dato ya limpio
    next();
  };
}

export default validate;
