import { Router } from "express";
import createDronesRouter from "./dronesRoutes.js";

// Router principal: monta cada recurso en su ruta
function createRouter({ dronesController }) {
  const router = Router();
  router.use("/drones", createDronesRouter(dronesController));
  return router;
}

export default createRouter;
