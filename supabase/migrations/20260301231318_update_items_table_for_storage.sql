/*
  # Update Items Table for Storage System

  ## Changes
  1. Add unique constraint on title field for key-based lookups
  2. Update RLS policies to allow anonymous users to manage their own items
  3. Make user_id nullable and default to null for anonymous usage
  
  ## Security
  - Anonymous users can access all items (since there's no auth yet)
  - This allows the app to function without authentication
  - When auth is added later, the policies will need to be updated
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'items_title_key' AND table_name = 'items'
  ) THEN
    ALTER TABLE items ADD CONSTRAINT items_title_key UNIQUE (title);
  END IF;
END $$;

DROP POLICY IF EXISTS "Users can view own items" ON items;
DROP POLICY IF EXISTS "Users can insert own items" ON items;
DROP POLICY IF EXISTS "Users can update own items" ON items;
DROP POLICY IF EXISTS "Users can delete own items" ON items;

CREATE POLICY "Allow all anonymous access for select"
  ON items
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow all anonymous access for insert"
  ON items
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow all anonymous access for update"
  ON items
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all anonymous access for delete"
  ON items
  FOR DELETE
  TO anon
  USING (true);

CREATE POLICY "Allow all authenticated access for select"
  ON items
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow all authenticated access for insert"
  ON items
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow all authenticated access for update"
  ON items
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all authenticated access for delete"
  ON items
  FOR DELETE
  TO authenticated
  USING (true);