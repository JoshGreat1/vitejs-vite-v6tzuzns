/*
  # Create Items Storage System

  ## Overview
  Creates a flexible storage system with an items table that can be used to store
  various types of data for the application.

  ## Tables Created
  
  ### items
  - `id` (uuid, primary key) - Unique identifier for each item
  - `title` (text, required) - Title or name of the item
  - `description` (text, optional) - Detailed description of the item
  - `status` (text, default: 'active') - Current status of the item (active, archived, deleted)
  - `metadata` (jsonb, optional) - Flexible field for storing additional data
  - `created_at` (timestamptz) - Timestamp when the item was created
  - `updated_at` (timestamptz) - Timestamp when the item was last updated
  - `user_id` (uuid, optional) - Reference to the user who owns this item

  ## Security
  
  ### Row Level Security (RLS)
  - RLS is enabled on the items table
  - Users can only view, insert, update, and delete their own items
  - Unauthenticated users have no access to items
  
  ## Indexes
  - Index on user_id for efficient user-specific queries
  - Index on status for filtering by status
  - Index on created_at for sorting by creation date
*/

CREATE TABLE IF NOT EXISTS items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  status text DEFAULT 'active',
  metadata jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  user_id uuid
);

ALTER TABLE items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own items"
  ON items
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own items"
  ON items
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own items"
  ON items
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own items"
  ON items
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_items_user_id ON items(user_id);
CREATE INDEX IF NOT EXISTS idx_items_status ON items(status);
CREATE INDEX IF NOT EXISTS idx_items_created_at ON items(created_at DESC);

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'update_items_updated_at'
  ) THEN
    CREATE TRIGGER update_items_updated_at
      BEFORE UPDATE ON items
      FOR EACH ROW
      EXECUTE FUNCTION update_updated_at_column();
  END IF;
END $$;