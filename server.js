import { config } from './config/index.js'
import { connectDb, disconnectDb } from './config/db.js'
import { createApp } from './app.js'
import { logger } from './utils/logger.js'

async function main() {
  await connectDb()

  const app = createApp()
  const server = app.listen(config.port, config.host)
  server.on('listening', () => {
    logger.info(`listening on http://${config.host}:${config.port}`)
  })
  server.on('error', (err) => {
    logger.error(`could not start the server: ${err.message}`)
    process.exit(1)
  })

  // Finish open requests, then close the DB connection.
  let stopping = false
  const shutdown = (signal) => {
    if (stopping) return
    stopping = true
    logger.info(`shutting down (${signal})`)
    server.close(async () => {
      await disconnectDb()
      process.exit(0)
    })
    // Don't hang forever on keep-alive connections.
    setTimeout(() => process.exit(0), 10_000).unref()
  }
  process.on('SIGINT', () => shutdown('SIGINT'))
  process.on('SIGTERM', () => shutdown('SIGTERM'))
}

main().catch((err) => {
  logger.error(`startup failed: ${err.message}`)
  process.exit(1)
})
