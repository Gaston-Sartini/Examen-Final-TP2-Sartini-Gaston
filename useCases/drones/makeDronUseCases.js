import reportarUbicacion from "./reportarUbicacion.js";
import getDrones from "./getDrones.js";

// Factory de casos de uso: recibe sus dependencias (inyección) y devuelve los casos listos para usar.
// Como el POST usa dos DAOs (drones y zonas), recibe un objeto con los dos (como en AvesBA).
function makeDronUseCases({ dronesDao, zonasDao }) {
  return {
    reportarUbicacion: (reporte) => reportarUbicacion(reporte, dronesDao, zonasDao),
    getDrones: () => getDrones(dronesDao),
  };
}

export default makeDronUseCases;
