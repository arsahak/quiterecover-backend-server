import { AppError } from '../utils/AppError.js'
import { logger } from '../utils/logger.js'

/** Any path that no route matched. */
export function notFound(req, res, next) {
  next(new AppError(404, 'not found'))
}

/** Turns every error into JSON: `{ "error": "..." }`. */
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  // Bad JSON in the request body.
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'invalid JSON' })
  }
  if (err instanceof AppError) {
    return res.status(err.status).json({ error: err.message })
  }
  // Log the real error, but never leak internals (DB details etc.) to the client.
  logger.error(`${req.method} ${req.originalUrl} failed`, err)
  res.status(500).json({ error: 'internal server error' })
}
