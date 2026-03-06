import { db } from "./client";
import { sql } from "drizzle-orm";

const CURRENT_VERSION = 1;

async function getDbVersion(): Promise<number> {
  const result = await db.get<{ value: string }>(
    sql`SELECT value FROM app_settings WHERE key = 'db_version'`
  );
  return result ? parseInt(result.value, 10) : 0;
}

async function setDbVersion(version: number) {
  await db.run(sql`
    INSERT OR REPLACE INTO app_settings (key, value, updated_at)
    VALUES ('db_version', ${String(version)}, ${Date.now()})
  `);
}

export async function runMigrations() {
  // v1: initial schema
  await db.run(sql`
    CREATE TABLE IF NOT EXISTS app_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    )
  `);

  const version = await getDbVersion();

  if (version < 1) {
    // Add future migration steps here
    await setDbVersion(1);
  }

  // Future migrations:
  // if (version < 2) { ... await setDbVersion(2); }
}
