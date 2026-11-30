import AppError from "../errors/AppError.js";

// Manejador centralizado de errores (4 parámetros). Toda respuesta de error es { errorMsg } (+ los campos extra del AppError).
function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ ...err.extra, errorMsg: err.message });
  }

  // JSON mal formado en el body (lo lanza express.json()). El único POST es /drones,
  // y la consigna pide { guardado: false } ante cualquier dato inválido.
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ guardado: false, errorMsg: "El body no es un JSON válido" });
  }

  console.error("Error no controlado:", err);
  res.status(500).json({ errorMsg: "Error interno del servidor" });
}

export default errorHandler;
