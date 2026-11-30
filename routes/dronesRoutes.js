import { Router } from "express";

// Router de drones: recibe el controlador ya armado (no crea dependencias).
// No valida: según el enunciado la validación es parte del negocio, así que la hace el caso de uso
// con models/dronSchema.js (ver el comentario de ese archivo).
function createDronesRouter(controller) {
  const router = Router();

  router.get("/", controller.getDrones);
  router.post("/", controller.reportarUbicacion);

  return router;
}

export default createDronesRouter;
