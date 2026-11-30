import distanciaGPS from "./distanciaGPS.js";
import { crearDron } from "../../models/dronSchema.js";

// Caso de uso: registrar el reporte de un dron y detectar si está en una zona restringida.

const DISTANCIA_MINIMA = 120; // metros

async function reportarUbicacion(datos, dronesDao, zonasDao) {
  // 1. Validar antes de tocar los datos: si es inválido lanza ValidationError y no se guarda nada
  const reporte = crearDron(datos);

  // 2. Si el dron existe se actualiza; si no, se registra ("creado" indica si era nuevo)
  const { creado } = await dronesDao.upsert({ ...reporte, fechaActualizacion: new Date().toISOString() });

  // 3. Distancia a cada zona y filtro: a menos de 120 m y por debajo de su altura máxima
  const zonas = await zonasDao.getAll();
  const enRiesgo = zonas
    .map((zona) => ({ zona, distancia: distanciaGPS(reporte.latitud, reporte.longitud, zona.latitud, zona.longitud) }))
    .filter(({ zona, distancia }) => distancia < DISTANCIA_MINIMA && reporte.altura < zona.alturaMaxima);

  // 4. Sin coincidencias no hay alerta; si hay varias, gana la más cercana
  if (enRiesgo.length === 0) return { creado, guardado: true, alerta: null };

  const { zona, distancia } = enRiesgo.reduce((masCercana, actual) =>
    actual.distancia < masCercana.distancia ? actual : masCercana,
  );

  return {
    creado,
    guardado: true,
    alerta: {
      idZona: zona.idZona,
      nombre: zona.nombre,
      distanciaGPS: Math.round(distancia * 100) / 100, // en metros, con 2 decimales
      altura: reporte.altura,
    },
  };
}

export default reportarUbicacion;
