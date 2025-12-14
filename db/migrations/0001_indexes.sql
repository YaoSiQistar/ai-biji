-- Partial unique constraint for personal workspace ownership
CREATE UNIQUE INDEX IF NOT EXISTS workspaces_personal_owner_unique
  ON workspaces(owner_user_id)
  WHERE type = 'personal';

-- Library indexes
CREATE UNIQUE INDEX IF NOT EXISTS libraries_active_name_unique
  ON libraries(workspace_id, name)
  WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS libraries_workspace_updated_idx
  ON libraries(workspace_id, updated_at DESC);

-- Node indexes
CREATE INDEX IF NOT EXISTS nodes_library_parent_order_idx
  ON nodes(library_id, parent_id, "order");
CREATE INDEX IF NOT EXISTS nodes_library_updated_idx
  ON nodes(library_id, updated_at DESC);
CREATE INDEX IF NOT EXISTS nodes_library_active_idx
  ON nodes(library_id)
  WHERE deleted_at IS NULL;

-- Share link indexes
CREATE UNIQUE INDEX IF NOT EXISTS share_links_token_idx
  ON share_links(token);
CREATE INDEX IF NOT EXISTS share_links_node_active_idx
  ON share_links(node_id)
  WHERE revoked_at IS NULL;

-- Docs full-text search vector + GIN index
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'docs' AND column_name = 'search_vector'
  ) THEN
    ALTER TABLE docs
      ADD COLUMN search_vector tsvector
        GENERATED ALWAYS AS (
          to_tsvector('simple', coalesce(content_text, ''))
        ) STORED;
  END IF;
END;
$$;

CREATE INDEX IF NOT EXISTS docs_search_vector_idx
  ON docs
  USING GIN(search_vector);
