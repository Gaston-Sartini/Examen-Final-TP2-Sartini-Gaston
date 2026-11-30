// Controlador de drones: traduce HTTP <-> casos de uso. No conoce los DAOs.
// Los errores que lanzan los casos de uso llegan solos al errorHandler (Express 5).
class DronesController {
  #useCases;

  constructor(useCases) {
    this.#useCases = useCases;
  }

  // POST /drones
  reportarUbicacion = async (req, res) => {
    res.status(201).json(await this.#useCases.reportarUbicacion(req.body));
  };

  // GET /drones
  getDrones = async (req, res) => {
    res.status(200).json(await this.#useCases.getDrones());
  };
}

export default DronesController;
