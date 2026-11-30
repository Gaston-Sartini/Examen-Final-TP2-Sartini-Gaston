// Error de negocio: el dato no cumple las reglas del modelo.
// No conoce HTTP (no tiene statusCode): la capa web decide cómo responderlo.
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

export default ValidationError;
