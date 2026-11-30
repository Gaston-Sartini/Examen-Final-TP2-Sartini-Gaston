// Schema de Dron (POST /drones), escrito a mano sin Zod.
// Devuelve { data } si es válido o { error } con el motivo.

export const REGEX = {
  alfanumerico6: /^[A-Za-z0-9]{6}$/, // ej: "DRN105"
};

const esNumero = (v) => typeof v === "number" && Number.isFinite(v);

// POST /drones: todos los campos obligatorios
export const createDronSchema = (body) => {
  const { id, latitud, longitud, altura } = body;

  if (typeof id !== "string" || !REGEX.alfanumerico6.test(id)) {
    return { error: "id: debe tener exactamente 6 caracteres alfanuméricos" };
  }
  if (!esNumero(latitud)) {
    return { error: "latitud: debe ser un número" };
  }
  if (!esNumero(longitud)) {
    return { error: "longitud: debe ser un número" };
  }
  if (!esNumero(altura) || altura < 0) {
    return { error: "altura: debe ser un número mayor o igual a 0" };
  }

  // Devuelvo solo los 4 campos: si mandan algo de más, se descarta
  return { data: { id, latitud, longitud, altura } };
};
