import AppError from "../errors/AppError.js";

// Expresiones regulares reutilizables. Se ajustan según lo que pida la consigna.
export const REGEX = {
  numerico: /^\d+$/, // id autoincremental: "1", "25"
  alfanumerico8: /^[A-Za-z0-9]{8}$/, // ej: "SEN4A9X1"
};

// Valida un parámetro de la URL contra una regex. Uso: validateParam("id", REGEX.numerico)
export function validateParam(nombre, regex = REGEX.numerico) {
  return (req, res, next) => {
    const valor = req.params[nombre];
    if (!regex.test(valor)) {
      return next(new AppError(`El parámetro '${nombre}' no es válido: ${valor}`, 400));
    }
    next();
  };
}

// Verifica que venga un body con forma de objeto (el detalle de cada campo lo valida el modelo)
export function validateBody(req, res, next) {
  const body = req.body;
  if (!body || typeof body !== "object" || Array.isArray(body) || Object.keys(body).length === 0) {
    return next(new AppError("El body debe ser un objeto JSON con datos", 400));
  }
  next();
}
