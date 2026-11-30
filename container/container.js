import { getDronesDao, getZonasDao } from "../dao/daoFactory.js";
import makeDronUseCases from "../useCases/drones/makeDronUseCases.js";
import DronesController from "../controllers/DronesController.js";
import createRouter from "../routes/index.js";

// Composition root: arma DAOs -> casos de uso -> controlador -> router.
function buildRouter() {
  const dronesDao = getDronesDao();
  const zonasDao = getZonasDao(); // el POST lo necesita para comparar el dron con las zonas

  const dronesController = new DronesController(makeDronUseCases({ dronesDao, zonasDao }));

  return createRouter({ dronesController });
}

export default buildRouter;
