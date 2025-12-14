import { NextResponse } from "next/server";
import { getDb, getSql } from "@/db";
import { ok, fail } from "@/lib/api/response";
import { ErrorCode } from "@/lib/api/errors";

export async function GET() {
  try {
    const db = getDb();
    const sql = getSql();
    await db.execute(sql`SELECT 1`);
    return NextResponse.json(ok({ db: "ok" }));
  } catch (error) {
    console.error("Health check failed", error);
    const message =
      error instanceof Error && error.message.includes("DATABASE_URL")
        ? "DATABASE_URL missing"
        : "数据库暂时不可用，请稍后再试";
    return NextResponse.json(fail(ErrorCode.INTERNAL, message), {
      status: 500,
    });
  }
}
