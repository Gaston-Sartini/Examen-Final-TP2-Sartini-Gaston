import { Router } from "express";

// Router de drones: recibe el controlador ya armado (no crea dependencias).
// No valida: la validación es negocio y la hace el caso de uso con models/dronSchema.js.
function createDronesRouter(controller) {
  const router = Router();

  router.get("/", controller.getDrones);
  router.post("/", controller.reportarUbicacion);

  return router;
}

export default createDronesRouter;
