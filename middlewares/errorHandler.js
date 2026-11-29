import AppError from "../errors/AppError.js";

// Manejador centralizado de errores (4 parámetros). Toda respuesta de error es { errorMsg }.
function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ errorMsg: err.message });
  }

  // JSON mal formado en el body (lo lanza express.json())
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ errorMsg: "El body no es un JSON válido" });
  }

  console.error("Error no controlado:", err);
  res.status(500).json({ errorMsg: "Error interno del servidor" });
}

export default errorHandler;
