import { createRequire } from 'node:module'
import { config } from '../config/index.js'
import { pingDb } from '../config/db.js'

const { version } = createRequire(import.meta.url)('../package.json')

/** GET /health: checks that the server and MongoDB are both up. */
export async function health(req, res) {
  await pingDb()
  res.json({
    status: 'ok',
    database: 'ok',
    env: config.appEnv,
    version
  })
}
