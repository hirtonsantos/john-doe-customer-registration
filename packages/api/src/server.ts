import { app } from './app'
import { connectMongo } from './lib/mongo'

const PORT = process.env.API_PORT || 3001

async function bootstrap() {
  try {
    await connectMongo()
  } catch (err) {
    console.warn('[MONGO] Nao foi possivel conectar ao MongoDB. Logs serao apenas via console.', err)
  }

  app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`)
  })
}

bootstrap()
