import { Router } from "express";
import { validateParam, validateBody, REGEX } from "../middlewares/validate.js";

// Router de productos: recibe el controlador ya armado (no crea dependencias).
function createProductosRouter(controller) {
  const router = Router();

  router.get("/", controller.getAll);
  router.get("/:id", validateParam("id", REGEX.numerico), controller.getById);
  router.post("/", validateBody, controller.create);
  router.put("/:id", validateParam("id", REGEX.numerico), validateBody, controller.update);

  return router;
}

export default createProductosRouter;
