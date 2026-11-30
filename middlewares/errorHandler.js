import AppError from "../errors/AppError.js";
import ValidationError from "../errors/ValidationError.js";

// Manejador centralizado de errores: todos los errores terminan acá y se responden con su código.
function errorHandler(err, req, res, next) {
  // Dato inválido (lo lanza el modelo desde el caso de uso): la consigna pide no modificar nada
  // y responder { guardado: false }
  if (err instanceof ValidationError) {
    return res.status(400).json({ guardado: false, errorMsg: err.message });
  }

  // JSON mal formado en el body (lo lanza express.json()): también es un dato inválido
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ guardado: false, errorMsg: "El body no es un JSON válido" });
  }

  // Errores HTTP de la app (ej: ruta inexistente -> 404)
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ errorMsg: err.message });
  }

  console.error("Error no controlado:", err);
  res.status(500).json({ errorMsg: "Error interno del servidor" });
}

export default errorHandler;
