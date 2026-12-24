import { sql } from 'drizzle-orm'
import { getDatabase } from './db'
import { inquiries } from './db/schema'

type Database = NonNullable<ReturnType<typeof getDatabase>>

let tableReady: Promise<void> | null = null

function ensureInquiriesTable(db: Database) {
  tableReady ??= db
    .execute(sql`
      CREATE TABLE IF NOT EXISTS inquiries (
        id serial PRIMARY KEY,
        created timestamptz NOT NULL DEFAULT now(),
        email text NOT NULL,
        message text NOT NULL
      )
    `)
    .then(() => undefined)
    .catch((error: unknown) => {
      tableReady = null
      throw error
    })

  return tableReady
}

export async function saveInquiry(email: string, message: string) {
  const db = getDatabase()
  if (!db) return false

  await ensureInquiriesTable(db)
  await db.insert(inquiries).values({ email, message })
  return true
}
