import { getProductosDao } from "../dao/daoFactory.js";
import makeProductoUseCases from "../useCases/productos/makeProductoUseCases.js";
import ProductosController from "../controllers/ProductosController.js";
import createRouter from "../routes/index.js";

// Composition root: arma DAO -> casos de uso -> controlador -> router.
function buildRouter() {
  const productosDao = getProductosDao();
  const productosUseCases = makeProductoUseCases(productosDao);
  const productosController = new ProductosController(productosUseCases);

  return createRouter({ productosController });
}

export default buildRouter;
