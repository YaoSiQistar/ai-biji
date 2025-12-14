import { NextRequest, NextResponse } from "next/server";
import { eq, and } from "drizzle-orm";
import { ok, fail } from "@/lib/api/response";
import { ErrorCode } from "@/lib/api/errors";
import { requireUser, AuthRequiredError } from "@/lib/auth/session";
import { ensurePersonalWorkspace } from "@/lib/bootstrap/personal-workspace";
import { getDb } from "@/db/index";
import { workspaces, workspaceMembers } from "@/db/schema";

const handleError = (error: unknown) => {
  if (error instanceof AuthRequiredError) {
    return NextResponse.json(
      fail(error.code, error.message),
      { status: error.status }
    );
  }

  console.error(error);
  return NextResponse.json(
    fail(ErrorCode.INTERNAL, "服务器开小差了，请稍后再试"),
    { status: 500 }
  );
};

export async function GET(req: NextRequest) {
  try {
    const user = await requireUser(req);
    const personalWorkspace = await ensurePersonalWorkspace(user.id);

    const db = getDb();
    const teamWorkspaces = await db
      .select({
        id: workspaces.id,
        name: workspaces.name,
        type: workspaces.type,
      })
      .from(workspaces)
      .innerJoin(workspaceMembers, eq(workspaceMembers.workspace_id, workspaces.id))
      .where(
        and(
          eq(workspaceMembers.user_id, user.id),
          eq(workspaces.type, "team")
        )
      )
      .orderBy(workspaces.name)
      .all();

    const workspaceList = [
      {
        id: personalWorkspace.workspaceId,
        name: personalWorkspace.name,
        type: "personal" as const,
      },
      ...teamWorkspaces,
    ];

    return NextResponse.json(
      ok({
        user: {
          id: user.id,
          email: user.email,
        },
        personalWorkspace,
        workspaces: workspaceList,
      })
    );
  } catch (error) {
    return handleError(error);
  }
}
