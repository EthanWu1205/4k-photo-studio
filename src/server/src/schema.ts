import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const galleryEntries = sqliteTable("gallery_entries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  beforeBlobKey: text("before_blob_key"),
  afterBlobKey: text("after_blob_key"),
  date: text("date").notNull().default(""),
  note: text("note").notNull().default(""),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
});
