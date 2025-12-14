import postgres from "postgres";
import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import { getDatabaseUrl } from "@/lib/env";

declare global {
  var __postgresClient: ReturnType<typeof postgres> | undefined;
  var __drizzleClient: PostgresJsDatabase | undefined;
}

const getConnection = () => {
  if (globalThis.__drizzleClient && globalThis.__postgresClient) {
    return {
      sql: globalThis.__postgresClient,
      db: globalThis.__drizzleClient,
    };
  }

  const connectionString = getDatabaseUrl();

  const sql = globalThis.__postgresClient ??= postgres(connectionString, {
    max: 2,
    ssl: { rejectUnauthorized: false },
  });

  const db = globalThis.__drizzleClient ??= drizzle<PostgresJsDatabase>(sql);

  return { sql, db };
};

export const getSql = () => getConnection().sql;
export const getDb = () => getConnection().db;
