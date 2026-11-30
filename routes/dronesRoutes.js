import { Router } from "express";
import validate from "../middlewares/validate.js";
import { createDronSchema } from "../schemas/dronSchema.js";

// Router de drones: recibe el controlador ya armado (no crea dependencias).
function createDronesRouter(controller) {
  const router = Router();

  router.get("/", controller.getDrones);
  // Si la validación falla no se toca nada y se responde { guardado: false } (lo que pide la consigna)
  router.post("/", validate(createDronSchema, "body", { guardado: false }), controller.reportarUbicacion);

  return router;
}

export default createDronesRouter;
