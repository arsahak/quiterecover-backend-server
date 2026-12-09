import mongoose from 'mongoose'
import { config } from './index.js'
import { logger } from '../utils/logger.js'

/** Connects to MongoDB and pings it, so startup fails fast if the DB is unreachable. */
export async function connectDb() {
  await mongoose.connect(config.mongodbUri, {
    dbName: config.mongodbDb,
    appName: 'backend-server',
    serverSelectionTimeoutMS: 5000
  })
  await pingDb()
  logger.info(`connected to MongoDB database \`${config.mongodbDb}\``)
}

export async function pingDb() {
  await mongoose.connection.db.admin().ping()
}

export async function disconnectDb() {
  await mongoose.disconnect()
}
