import { Router } from 'express'
import { health } from '../controllers/health.controller.js'

/** All URL paths are defined here. Handlers live in `controllers/`. */
export const router = Router()

router.get('/health', health)
// Future: router.use('/api/v1/auth', authRoutes) etc.
