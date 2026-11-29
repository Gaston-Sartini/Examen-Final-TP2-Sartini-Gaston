import { Router } from "express";
import createProductosRouter from "./productosRoutes.js";

// Router principal: monta cada recurso en su ruta
function createRouter({ productosController }) {
  const router = Router();
  router.use("/productos", createProductosRouter(productosController));
  return router;
}

export default createRouter;
