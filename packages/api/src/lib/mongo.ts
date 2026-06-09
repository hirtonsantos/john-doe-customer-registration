import { MongoClient, Db } from 'mongodb'

let client: MongoClient | null = null
let db: Db | null = null

export async function connectMongo(): Promise<Db> {
  if (db) return db

  const url = process.env.MONGO_URL || 'mongodb://localhost:27017/customer_logs'
  client = new MongoClient(url)
  await client.connect()
  db = client.db()
  console.log('[MONGO] Conectado ao MongoDB')
  return db
}

export function getDb(): Db {
  if (!db) throw new Error('MongoDB nao conectado. Chame connectMongo() primeiro.')
  return db
}

export async function disconnectMongo(): Promise<void> {
  if (client) {
    await client.close()
    client = null
    db = null
  }
}
