import express, { type Express } from 'express'
import cors from 'cors'
import { customerRouter } from './routes/customer.routes'
import { logsRouter } from './routes/logs.routes'
import { errorHandler } from './middleware/error-handler'
import { requestLogger } from './middleware/request-logger'

const app: Express = express()

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }))
app.use(express.json())
app.use(requestLogger)

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/customers', customerRouter)
app.use('/api/logs', logsRouter)

app.use(errorHandler)

export { app }
