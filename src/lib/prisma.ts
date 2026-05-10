import { PrismaClient } from "@prisma/client";

function buildDatabaseUrl(): string {
  // Allow pre-built URL as fallback
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;

  const host = process.env.DB_HOST ?? "localhost";
  const port = process.env.DB_PORT ?? "5432";
  const user = process.env.DB_USER ?? "user";
  const password = process.env.DB_PASSWORD ?? "password";
  const database = process.env.DB_NAME ?? "momento";
  const schema = process.env.DB_SCHEMA ?? "public";
  const params = new URLSearchParams();
  if (process.env.DB_SSL) params.set("sslmode", process.env.DB_SSL);
  if (process.env.DB_POOL_SIZE) params.set("connection_limit", process.env.DB_POOL_SIZE);

  const query = params.toString() ? `?${params}` : "";
  return `postgresql://${user}:${password}@${host}:${port}/${database}?schema=${schema}${query}`;
}

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasourceUrl: buildDatabaseUrl(),
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
