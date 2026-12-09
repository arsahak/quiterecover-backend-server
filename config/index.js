// Settings from environment variables (.env during development).

try {
  process.loadEnvFile()
} catch {
  // No .env file: use the real environment (production).
}

function required(name) {
  const value = process.env[name]
  if (!value) throw new Error(`${name} is not set`)
  return value
}

const port = Number(process.env.PORT ?? 8000)
if (!Number.isInteger(port) || port <= 0) throw new Error('PORT must be a number')

export const config = Object.freeze({
  appEnv: process.env.APP_ENV ?? 'development',
  host: process.env.HOST ?? '127.0.0.1',
  port,
  mongodbUri: required('MONGODB_URI'),
  mongodbDb: process.env.MONGODB_DB ?? 'data_recovery',
  corsOrigins: (process.env.CORS_ORIGINS ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
})

export const isProduction = config.appEnv === 'production'
