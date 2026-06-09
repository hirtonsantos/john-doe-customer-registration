import { Request, Response, NextFunction } from 'express'
import { log, generateTraceId } from '../lib/logger'

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const traceId = generateTraceId()
  ;(req as unknown as Record<string, unknown>).traceId = traceId
  const start = Date.now()

  res.on('finish', () => {
    const duration = Date.now() - start
    const level = res.statusCode >= 400 ? (res.statusCode >= 500 ? 'error' : 'warn') : 'info'

    log({
      traceId,
      level,
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      duration,
      message: `${req.method} ${req.originalUrl} ${res.statusCode}`,
      meta: {
        userAgent: req.get('user-agent'),
        ip: req.ip,
        body: req.method === 'POST' ? sanitizeBody(req.body) : undefined,
      },
    })
  })

  next()
}

// Remove dados sensiveis do body antes de logar
function sanitizeBody(body: Record<string, unknown>): Record<string, unknown> {
  if (!body || typeof body !== 'object') return body
  const sanitized = { ...body }
  // Mascara CPF no log
  if (typeof sanitized.cpf === 'string') {
    sanitized.cpf = sanitized.cpf.replace(/(\d{3})\d{3}\d{3}(\d{2})/, '$1.***.***-$2')
  }
  return sanitized
}
