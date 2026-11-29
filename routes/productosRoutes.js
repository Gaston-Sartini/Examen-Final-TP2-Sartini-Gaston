import { Router } from "express";
import validate, { validateParams } from "../middlewares/validate.js";
import { createProductoSchema, updateProductoSchema, productoIdParamSchema } from "../schemas/productoSchema.js";

// Router de productos: recibe el controlador ya armado (no crea dependencias).
function createProductosRouter(controller) {
  const router = Router();

  router.get("/", controller.getAll);
  router.get("/:id", validateParams(productoIdParamSchema), controller.getById);
  router.post("/", validate(createProductoSchema), controller.create);
  router.put("/:id", validateParams(productoIdParamSchema), validate(updateProductoSchema), controller.update);

  return router;
}

export default createProductosRouter;
