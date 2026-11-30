import ValidationError from "../errors/ValidationError.js";

// Schema del dron (modelo): define su forma y sus reglas de validación (sin Zod).
// Es negocio puro: no conoce Express, HTTP ni el DAO.
//
// La validación está acá y no en un middleware validate(schema) en la ruta, como en clase por lo siguiente:
// El enunciado dice: "La validación de datos es una parte importante del negocio. Observar cómo y
// dónde realizarla", y pide "modelos". Por eso valida el modelo y lo invoca el caso de uso
// (reportarUbicacion) ANTES de guardar: si un dato es inválido no se modifica nada, como pide la
// consigna. El modelo lanza ValidationError (sin statusCode) y el errorHandler lo traduce a
// 400 { guardado: false, errorMsg }.

const ID_REGEX = /^[A-Za-z0-9]{6}$/; // 6 caracteres alfanuméricos, ej: "DRN105"

const esNumero = (v) => typeof v === "number" && Number.isFinite(v);

// Recibe los datos del reporte y devuelve el dron limpio, o lanza ValidationError con el motivo.
export function crearDron(datos) {
  if (!datos || typeof datos !== "object" || Array.isArray(datos)) {
    throw new ValidationError("El reporte debe ser un objeto");
  }

  const { id, latitud, longitud, altura } = datos;

  if (typeof id !== "string" || !ID_REGEX.test(id)) {
    throw new ValidationError("id: debe tener exactamente 6 caracteres alfanuméricos");
  }
  if (!esNumero(latitud) || latitud < -90 || latitud > 90) {
    throw new ValidationError("latitud: debe ser un número entre -90 y 90");
  }
  if (!esNumero(longitud) || longitud < -180 || longitud > 180) {
    throw new ValidationError("longitud: debe ser un número entre -180 y 180");
  }
  if (!esNumero(altura) || altura < 0) {
    throw new ValidationError("altura: debe ser un número mayor o igual a 0");
  }

  // Solo se devuelven los 4 campos: si mandan algo de más, se descarta
  return { id, latitud, longitud, altura };
}
