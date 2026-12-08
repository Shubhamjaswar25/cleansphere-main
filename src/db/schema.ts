import { pgTable, serial, text, timestamp, jsonb } from "drizzle-orm/pg-core";

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  company: text("company"),
  type: text("type").notNull().default("consultation"), // consultation | scoping | pilot
  problems: jsonb("problems").$type<string[]>().default([]),
  tools: text("tools"),
  details: text("details"),
  preferredDate: text("preferred_date"),
  preferredTime: text("preferred_time"),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
