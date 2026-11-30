// Fórmula de Haversine (dada por la consigna): distancia horizontal en metros entre dos puntos GPS.
// Es cálculo de negocio puro: no conoce HTTP ni el DAO.
function distanciaGPS(lat1, lon1, lat2, lon2) {
  const R = 6371000; // radio terrestre en metros
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const lat1Rad = (lat1 * Math.PI) / 180;
  const lat2Rad = (lat2 * Math.PI) / 180;

  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1Rad) * Math.cos(lat2Rad) * Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // distancia en metros
}

export default distanciaGPS;
