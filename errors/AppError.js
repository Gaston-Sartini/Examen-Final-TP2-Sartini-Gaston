// Error de la aplicación: lleva el mensaje y el código HTTP que debe devolverse.
// "extra" son campos que se suman a la respuesta de error (ej: { guardado: false } que pide la consigna).
class AppError extends Error {
  constructor(message, statusCode = 400, extra = {}) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.extra = extra;
  }
}

export default AppError;
