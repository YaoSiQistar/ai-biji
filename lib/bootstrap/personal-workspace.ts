import { eq, and } from "drizzle-orm";
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import { getDb } from "@/db/index";
import { workspaces, workspaceMembers } from "@/db/schema";

const PERSONAL_WORKSPACE_NAME = "Personal Workspace";
const PERSONAL_TYPE = "personal";
const PERSONAL_UNIQUE = "workspaces_personal_owner_unique";

export type PersonalWorkspaceSummary = {
  workspaceId: string;
  name: string;
};

async function fetchExistingPersonalWorkspace(
  db: PostgresJsDatabase,
  userId: string
): Promise<PersonalWorkspaceSummary | null> {
  const [workspace] = await db
    .select({
      id: workspaces.id,
      name: workspaces.name,
    })
    .from(workspaces)
    .where(
      and(
        eq(workspaces.owner_user_id, userId),
        eq(workspaces.type, PERSONAL_TYPE)
      )
    )
    .limit(1);

  if (!workspace) {
    return null;
  }

  return {
    workspaceId: workspace.id,
    name: workspace.name,
  };
}

async function ensureOwnerMembership(
  db: PostgresJsDatabase,
  workspaceId: string,
  userId: string
) {
  const [membership] = await db
    .select()
    .from(workspaceMembers)
    .where(
      and(
        eq(workspaceMembers.workspace_id, workspaceId),
        eq(workspaceMembers.user_id, userId)
      )
    )
    .limit(1);

  if (membership) {
    return;
  }

  await db.insert(workspaceMembers).values({
    workspace_id: workspaceId,
    user_id: userId,
    role: "owner",
  });
}

function isUniqueConstraintError(error: unknown, constraint: string) {
  if (!error || typeof error !== "object") {
    return false;
  }

  const candidate = error as {
    code?: string;
    constraint?: string;
    message?: string;
  };

  if (candidate.code !== "23505") {
    return false;
  }

  return (
    candidate.constraint === constraint ||
    (typeof candidate.message === "string" &&
      candidate.message.includes(constraint))
  );
}

export async function ensurePersonalWorkspace(userId: string): Promise<PersonalWorkspaceSummary> {
  const db = getDb();
  const existing = await fetchExistingPersonalWorkspace(db, userId);
  if (existing) {
    await ensureOwnerMembership(db, existing.workspaceId, userId);
    return existing;
  }

  try {
    return await db.transaction(async (tx) => {
      const [workspace] = await tx
        .insert(workspaces)
        .values({
          type: PERSONAL_TYPE,
          name: PERSONAL_WORKSPACE_NAME,
          owner_user_id: userId,
        })
        .returning({
          id: workspaces.id,
          name: workspaces.name,
        });

      if (!workspace) {
        throw new Error("无法创建个人 workspace");
      }

      await tx.insert(workspaceMembers).values({
        workspace_id: workspace.id,
        user_id: userId,
        role: "owner",
      });

      return {
        workspaceId: workspace.id,
        name: workspace.name,
      };
    });
  } catch (error) {
    if (isUniqueConstraintError(error, PERSONAL_UNIQUE)) {
      const fallback = await fetchExistingPersonalWorkspace(db, userId);
      if (fallback) {
        await ensureOwnerMembership(db, fallback.workspaceId, userId);
        return fallback;
      }
    }
    throw error;
  }
}
