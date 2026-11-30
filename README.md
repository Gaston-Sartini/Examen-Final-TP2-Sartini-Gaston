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
| `routes/` | Rutas por recurso; reciben el controller ya armado. No validan. |
| `controllers/` | Traducen HTTP ↔ casos de uso y eligen el código de estado (201 dron nuevo / 200 actualizado). |
| `useCases/` | Lógica de negocio (incluye validar con el modelo) y la factory `makeDronUseCases({ dronesDao, zonasDao })`. |
| `models/` | `dronSchema.js`, el modelo del dron: su forma y sus reglas de validación (sin Zod, con regex). Negocio puro. |
| `dao/` | Persistencia en memoria, `daoFactory` (elige qué DAO se usa) y `data/zonas.js` (listado fijo de zonas). |
| `middlewares/` | `logger`, `notFound`, `errorHandler`. |
| `errors/` | `AppError` (error HTTP con `statusCode`) y `ValidationError` (error de negocio, sin HTTP). |

## Flujo de una petición
`ruta → controller → caso de uso (valida con el modelo + reglas de negocio) → DAO`

La validación es parte del negocio: la hace el caso de uso llamando a `crearDron()` del modelo, antes de tocar los datos. Si falla, el modelo lanza `ValidationError`. Todos los errores llegan solos al `errorHandler` (Express 5): `ValidationError` y JSON mal formado → `400 { guardado: false, errorMsg }`; `AppError` (ej: ruta inexistente) → `{ "errorMsg": "..." }` con su status; cualquier otro → `500`.

## Endpoints
| Método | Ruta | Respuestas |
|---|---|---|
| POST | `/drones` | 201 dron nuevo / 200 dron actualizado `{ guardado: true, alerta }`, 400 `{ guardado: false, errorMsg }` |
| GET | `/drones` | 200 |

## Reglas de negocio (en `useCases/drones/reportarUbicacion.js`)
- Si llega un reporte de un dron existente, se pisa su posición, altura y `fechaActualizacion` (upsert por `id`).
- Se calcula la distancia (Haversine, `useCases/drones/distanciaGPS.js`) a todas las zonas.
- Hay alerta si la distancia es menor a 120 m y la altura del dron es menor a la `alturaMaxima` de la zona. Si coinciden varias, gana la más cercana.
- Validación (en `models/dronSchema.js`): `id` de 6 caracteres alfanuméricos, `latitud` numérica entre -90 y 90, `longitud` numérica entre -180 y 180, `altura` numérica ≥ 0.
- Las zonas son un listado fijo en `dao/data/zonas.js` (capa de persistencia).
