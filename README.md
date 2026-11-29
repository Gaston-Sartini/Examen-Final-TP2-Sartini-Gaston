# Examen Final TP2 — Sartini Gastón

Backend en Node.js + Express, RESTful y separado en capas. Persiste en la memoria RAM del servidor, sin base de datos.

## Cómo levantarlo
```
npm install
npm run dev      (con --watch)
npm start
```
El servidor corre en `http://localhost:3000`. Las pruebas están en `requests.http`.

## Estructura
| Carpeta / archivo | Responsabilidad |
|---|---|
| `index.js` | Levanta el servidor (`listen`). |
| `app.js` | Arma Express: middlewares, router, 404 y errorHandler. |
| `container/` | Composition root: arma DAO → casos de uso → controller → router. |
| `routes/` | Rutas por recurso; reciben el controller ya armado. |
| `controllers/` | Traducen HTTP ↔ casos de uso y ponen los códigos de estado. |
| `useCases/` | Lógica de negocio y la factory `makeXxxUseCases(dao)`. |
| `schemas/` | Forma de la entidad y validación de sus datos (sin Zod, con regex). |
| `dao/` | Persistencia en memoria y `daoFactory`, que elige qué DAO se usa. |
| `services/` | Servicio de mails (simulado). |
| `middlewares/` | `logger`, `validate(schema, target)`, `notFound`, `errorHandler`. |
| `errors/AppError.js` | Error con `statusCode`. |

## Flujo de una petición
`ruta → validate(schema) → controller → caso de uso (reglas de negocio) → DAO`

Los errores se lanzan como `new AppError(mensaje, status)`. El `errorHandler` responde `{ "errorMsg": "..." }` con ese status.

## Endpoints
| Método | Ruta | Respuestas |
|---|---|---|
| GET | `/productos` | 200 |
| GET | `/productos/:id` | 200, 400 (id inválido), 404 |
| POST | `/productos` | 201, 400 (datos inválidos) |
| PUT | `/productos/:id` | 200, 400, 404 |
