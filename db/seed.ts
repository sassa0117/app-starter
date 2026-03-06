import { db } from "./client";
import { appSettings } from "./schema";
import { sql } from "drizzle-orm";

export async function seedData() {
  // Insert default theme if not exists
  await db.run(sql`
    INSERT OR IGNORE INTO app_settings (key, value, updated_at)
    VALUES ('theme', 'pastel-sky', ${Date.now()})
  `);
}
