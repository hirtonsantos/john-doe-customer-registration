import { randomUUID } from 'crypto'
import { getDb } from './mongo'

export interface LogEntry {
  traceId: string
  timestamp: Date
  level: 'info' | 'warn' | 'error'
  method: string
  path: string
  statusCode?: number
  duration?: number
  message: string
  meta?: Record<string, unknown>
}

export async function log(entry: Omit<LogEntry, 'timestamp'>) {
  const doc: LogEntry = {
    ...entry,
    timestamp: new Date(),
  }

  // Sempre loga no console (stdout estruturado)
  const consoleMsg = `[${doc.level.toUpperCase()}] ${doc.traceId} ${doc.method} ${doc.path} ${doc.statusCode ?? ''} ${doc.duration ? doc.duration + 'ms' : ''} — ${doc.message}`
  if (doc.level === 'error') {
    console.error(consoleMsg)
  } else {
    console.log(consoleMsg)
  }

  // Persiste no MongoDB (fire-and-forget, nao bloqueia a request)
  try {
    const db = getDb()
    await db.collection('request_logs').insertOne(doc)
  } catch {
    // Se o Mongo estiver fora, nao quebra a aplicacao
  }
}

export function generateTraceId(): string {
  return randomUUID().slice(0, 8)
}
