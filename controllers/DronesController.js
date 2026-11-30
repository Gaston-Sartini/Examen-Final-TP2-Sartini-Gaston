// Controlador de drones: traduce HTTP <-> casos de uso. No conoce los DAOs.
// Los errores (incluido el ValidationError del modelo) llegan solos al errorHandler (Express 5).
class DronesController {
  #useCases;

  constructor(useCases) {
    this.#useCases = useCases;
  }

  // POST /drones: 201 si el dron es nuevo, 200 si se actualizó su último reporte
  reportarUbicacion = async (req, res) => {
    const { creado, ...respuesta } = await this.#useCases.reportarUbicacion(req.body);
    res.status(creado ? 201 : 200).json(respuesta); // body: { guardado, alerta } como pide la consigna
  };

  // GET /drones
  getDrones = async (req, res) => {
    res.status(200).json(await this.#useCases.getDrones());
  };
}

export default DronesController;
