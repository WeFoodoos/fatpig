import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'

export const inquiries = pgTable('inquiries', {
  id: serial('id').primaryKey(),
  created: timestamp('created', { withTimezone: true }).defaultNow().notNull(),
  email: text('email').notNull(),
  message: text('message').notNull(),
})
