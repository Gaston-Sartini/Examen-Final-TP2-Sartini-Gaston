import distanciaGPS from "./distanciaGPS.js";

// Caso de uso: recibir el reporte de un dron (POST /drones).
// El formato ya lo validó el schema; acá van las reglas de negocio:
//   1. guardar el dron con su última posición, altura y fecha de actualización (upsert)
//   2. comparar su posición y altura con todas las zonas restringidas
//   3. si hay zonas en riesgo, la alerta es la de la zona más cercana

const DISTANCIA_MINIMA = 120; // metros

async function reportarUbicacion(reporte, dronesDao, zonasDao) {
  // 1. Si el dron existe se actualiza; si no, se registra
  await dronesDao.upsert({ ...reporte, fechaActualizacion: new Date().toISOString() });

  // 2. Distancia a cada zona y filtro: a menos de 120 m y por debajo de su altura máxima
  const zonas = await zonasDao.getAll();
  const enRiesgo = zonas
    .map((zona) => ({ zona, distancia: distanciaGPS(reporte.latitud, reporte.longitud, zona.latitud, zona.longitud) }))
    .filter(({ zona, distancia }) => distancia < DISTANCIA_MINIMA && reporte.altura < zona.alturaMaxima);

  // 3. Sin coincidencias no hay alerta; si hay varias, gana la más cercana
  if (enRiesgo.length === 0) return { guardado: true, alerta: null };

  const { zona, distancia } = enRiesgo.reduce((masCercana, actual) =>
    actual.distancia < masCercana.distancia ? actual : masCercana,
  );

  return {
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
