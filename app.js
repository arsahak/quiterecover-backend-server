import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import { config, isProduction } from './config/index.js'
import { router } from './routes/index.js'
import { errorHandler, notFound } from './middleware/error.js'

export function createApp() {
  const app = express()

  app.disable('x-powered-by')
  // Behind Nginx in production: trust its X-Forwarded-* headers.
  if (isProduction) app.set('trust proxy', 1)

  app.use(
    cors({
      origin: config.corsOrigins,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
      allowedHeaders: ['Authorization', 'Content-Type']
    })
  )
  app.use(express.json({ limit: '1mb' }))
  app.use(morgan(isProduction ? 'combined' : 'dev'))

  app.use(router)

  app.use(notFound)
  app.use(errorHandler)
  return app
}
