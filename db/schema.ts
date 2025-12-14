import { sql } from "drizzle-orm";
import {
  pgEnum,
  pgTable,
  timestamp,
  unsigned,
  uuid,
  text,
  integer,
  jsonb,
  boolean,
} from "drizzle-orm/pg-core";

export const workspaceTypeEnum = pgEnum("workspace_type", ["personal", "team"]);
export const workspaceMemberRoleEnum = pgEnum("workspace_member_role", [
  "owner",
  "member",
]);
export const libraryPermissionEnum = pgEnum("library_permission", [
  "viewer",
  "editor",
]);
export const nodeTypeEnum = pgEnum("node_type", ["folder", "doc"]);
export const docStatusEnum = pgEnum("doc_status", ["draft", "published", "archived"]);
export const revisionKindEnum = pgEnum("revision_kind", [
  "autosave",
  "manual",
  "rollback",
]);
export const sharePermissionEnum = pgEnum("share_permission", ["read"]);
export const entityTypeEnum = pgEnum("activity_entity_type", [
  "library",
  "node",
  "share",
]);
export const activityActionEnum = pgEnum("activity_action", [
  "create",
  "update",
  "move",
  "delete",
  "restore",
  "share_create",
  "share_revoke",
  "publish",
  "archive",
]);

export const workspaces = pgTable("workspaces", {
  id: uuid("id").defaultRandom().primaryKey(),
  type: workspaceTypeEnum("type").notNull(),
  name: text("name").notNull(),
  owner_user_id: uuid("owner_user_id").notNull(),
  created_at: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
  updated_at: timestamp("updated_at", { withTimezone: true }).notNull().default(sql`now()`),
});

export const workspaceMembers = pgTable(
  "workspace_members",
  {
    workspace_id: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    user_id: uuid("user_id").notNull(),
    role: workspaceMemberRoleEnum("role").notNull().default("member"),
    created_at: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
  },
  (table) => ({
    primaryKey: (fields) => [fields.workspace_id, fields.user_id],
  })
);

export const libraries = pgTable("libraries", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspace_id: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "restrict" }),
  name: text("name").notNull(),
  description: text("description"),
  default_permission: libraryPermissionEnum("default_permission").notNull().default("editor"),
  created_by: uuid("created_by").notNull(),
  created_at: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
  updated_at: timestamp("updated_at", { withTimezone: true }).notNull().default(sql`now()`),
  deleted_at: timestamp("deleted_at", { withTimezone: true }),
});

export const nodes = pgTable("nodes", {
  id: uuid("id").defaultRandom().primaryKey(),
  library_id: uuid("library_id")
    .notNull()
    .references(() => libraries.id, { onDelete: "restrict" }),
  type: nodeTypeEnum("type").notNull(),
  parent_id: uuid("parent_id").references(() => nodes.id, { onDelete: "restrict" }),
  title: text("title").notNull(),
  order: integer("order").notNull().default(0),
  created_by: uuid("created_by").notNull(),
  updated_by: uuid("updated_by").notNull(),
  created_at: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
  updated_at: timestamp("updated_at", { withTimezone: true }).notNull().default(sql`now()`),
  deleted_at: timestamp("deleted_at", { withTimezone: true }),
});

export const docs = pgTable("docs", {
  node_id: uuid("node_id")
    .primaryKey()
    .references(() => nodes.id, { onDelete: "cascade" }),
  status: docStatusEnum("status").notNull().default("draft"),
  content_json: jsonb("content_json").notNull().default(sql`'{}'::jsonb`),
  content_text: text("content_text").notNull().default(""),
  published_at: timestamp("published_at", { withTimezone: true }),
  updated_by: uuid("updated_by").notNull(),
  updated_at: timestamp("updated_at", { withTimezone: true }).notNull().default(sql`now()`),
});

export const docRevisions = pgTable("doc_revisions", {
  id: uuid("id").defaultRandom().primaryKey(),
  node_id: uuid("node_id")
    .notNull()
    .references(() => nodes.id, { onDelete: "cascade" }),
  kind: revisionKindEnum("kind").notNull(),
  content_json: jsonb("content_json").notNull(),
  content_text: text("content_text").notNull(),
  created_by: uuid("created_by").notNull(),
  created_at: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
});

export const shareLinks = pgTable("share_links", {
  id: uuid("id").defaultRandom().primaryKey(),
  node_id: uuid("node_id")
    .notNull()
    .references(() => nodes.id, { onDelete: "cascade" }),
  token: text("token").notNull(),
  permission: sharePermissionEnum("permission").notNull().default("read"),
  expires_at: timestamp("expires_at", { withTimezone: true }),
  revoked_at: timestamp("revoked_at", { withTimezone: true }),
  created_by: uuid("created_by").notNull(),
  created_at: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
});

export const favorites = pgTable(
  "favorites",
  {
    user_id: uuid("user_id").notNull(),
    node_id: uuid("node_id")
      .notNull()
      .references(() => nodes.id, { onDelete: "cascade" }),
    created_at: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
  },
  (table) => ({
    primaryKey: (fields) => [fields.user_id, fields.node_id],
  })
);

export const recentViews = pgTable(
  "recent_views",
  {
    user_id: uuid("user_id").notNull(),
    node_id: uuid("node_id")
      .notNull()
      .references(() => nodes.id, { onDelete: "cascade" }),
    last_viewed_at: timestamp("last_viewed_at", { withTimezone: true }).notNull().default(sql`now()`),
  },
  (table) => ({
    primaryKey: (fields) => [fields.user_id, fields.node_id],
  })
);

export const activityEvents = pgTable("activity_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspace_id: uuid("workspace_id")
    .notNull()
    .references(() => workspaces.id, { onDelete: "cascade" }),
  actor_user_id: uuid("actor_user_id").notNull(),
  entity_type: entityTypeEnum("entity_type").notNull(),
  entity_id: uuid("entity_id").notNull(),
  action: activityActionEnum("action").notNull(),
  metadata: jsonb("metadata").notNull().default(sql`'{}'::jsonb`),
  created_at: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
});
