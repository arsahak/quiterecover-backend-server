/**
 * An error the client may see. Throw it from any handler:
 *   throw new AppError(404, 'not found')
 * Every other error becomes a 500 "internal server error" and is only logged.
 */
export class AppError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}
