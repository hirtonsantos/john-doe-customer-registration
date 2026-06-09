import { Router, type Router as RouterType } from 'express'
import { getDb } from '../lib/mongo'

const router: RouterType = Router()

// GET /api/logs — Consultar logs recentes
router.get('/', async (req, res, next) => {
  try {
    const limit = Math.min(Number(req.query.limit) || 50, 200)
    const level = req.query.level as string | undefined

    const filter: Record<string, unknown> = {}
    if (level && ['info', 'warn', 'error'].includes(level)) {
      filter.level = level
    }

    const db = getDb()
    const logs = await db
      .collection('request_logs')
      .find(filter)
      .sort({ timestamp: -1 })
      .limit(limit)
      .toArray()

    res.json({ success: true, data: logs })
  } catch (err) {
    next(err)
  }
})

export { router as logsRouter }
