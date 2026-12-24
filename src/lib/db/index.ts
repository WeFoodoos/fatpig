import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schema'

const globalForDb = globalThis as unknown as { inquiryPool?: Pool }

export function getDatabase() {
  const connectionString = process.env.DATABASE_URL
  if (!connectionString) return null

  const pool = (globalForDb.inquiryPool ??= new Pool({ connectionString }))
  return drizzle(pool, { schema })
}
