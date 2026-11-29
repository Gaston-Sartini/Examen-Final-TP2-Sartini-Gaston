import AppError from "../errors/AppError.js";

// Rutas inexistentes -> 404
function notFound(req, res, next) {
  next(new AppError(`La ruta ${req.method} ${req.originalUrl} no existe`, 404));
}

export default notFound;
