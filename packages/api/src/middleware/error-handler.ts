import { Request, Response, NextFunction } from 'express'
import { ZodError } from 'zod'

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (err instanceof ZodError) {
    res.status(400).json({
      success: false,
      error: 'Dados invalidos',
      details: err.errors.map((e) => ({
        field: e.path.join('.'),
        message: e.message,
      })),
    })
    return
  }

  const status = (err as Error & { status?: number }).status || 500
  if (status === 500) console.error('[ERROR]', err.message)
  res.status(status).json({
    success: false,
    error: err.message || 'Erro interno do servidor',
  })
}
