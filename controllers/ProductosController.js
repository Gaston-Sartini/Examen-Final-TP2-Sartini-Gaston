// Controlador: traduce HTTP <-> casos de uso. No conoce el DAO.
// Los errores que lanzan los casos de uso llegan solos al errorHandler (Express 5).
class ProductosController {
  #useCases;

  constructor(useCases) {
    this.#useCases = useCases;
  }

  // GET /productos
  getAll = async (req, res) => {
    res.status(200).json(await this.#useCases.getProductos());
  };

  // GET /productos/:id
  getById = async (req, res) => {
    res.status(200).json(await this.#useCases.getProductoById(Number(req.params.id)));
  };

  // POST /productos
  create = async (req, res) => {
    res.status(201).json(await this.#useCases.createProducto(req.body));
  };

  // PUT /productos/:id
  update = async (req, res) => {
    res.status(200).json(await this.#useCases.updateProducto(Number(req.params.id), req.body));
  };
}

export default ProductosController;
