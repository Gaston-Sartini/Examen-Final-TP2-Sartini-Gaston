import express from "express";
import logger from "./middlewares/logger.js";
import notFound from "./middlewares/notFound.js";
import errorHandler from "./middlewares/errorHandler.js";
import buildRouter from "./container/container.js";

// Arma la aplicación Express (sin levantar el servidor)
const app = express();

app.use(logger);
app.use(express.json());

app.use(buildRouter());

// Siempre al final: 404 y manejador de errores
app.use(notFound);
app.use(errorHandler);

export default app;
