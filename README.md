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
| `useCases/` | Lógica de negocio y la factory `makeDronUseCases({ dronesDao, zonasDao })`. |
| `schemas/` | Forma de la entidad y validación de sus datos (sin Zod, con regex). |
| `dao/` | Persistencia en memoria y `daoFactory`, que elige qué DAO se usa. |
| `middlewares/` | `logger`, `validate(schema, target)`, `notFound`, `errorHandler`. |
| `errors/AppError.js` | Error con `statusCode`. |

## Flujo de una petición
`ruta → validate(schema) → controller → caso de uso (reglas de negocio) → DAO`

Los errores se lanzan como `new AppError(mensaje, status, extra)`. El `errorHandler` responde `{ ...extra, "errorMsg": "..." }` con ese status. En `POST /drones`, `extra` es `{ guardado: false }`.

## Endpoints
| Método | Ruta | Respuestas |
|---|---|---|
| POST | `/drones` | 201 `{ guardado: true, alerta }`, 400 `{ guardado: false, errorMsg }` |
| GET | `/drones` | 200 |

## Reglas de negocio (en `useCases/drones/reportarUbicacion.js`)
- Si llega un reporte de un dron existente, se pisa su posición, altura y `fechaActualizacion` (upsert por `id`).
- Se calcula la distancia (Haversine, `useCases/drones/distanciaGPS.js`) a todas las zonas.
- Hay alerta si la distancia es menor a 120 m y la altura del dron es menor a la `alturaMaxima` de la zona. Si coinciden varias, gana la más cercana.
- Las zonas son un listado fijo, cargado en `dao/daoFactory.js` (capa de persistencia).
