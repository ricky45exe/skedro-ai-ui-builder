import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS projects (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id TEXT NOT NULL,
        project_name TEXT NOT NULL,
        layout_json JSONB NOT NULL DEFAULT '[]',
        preview_image TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    // Add column if it doesn't exist
    await sql`
      ALTER TABLE projects ADD COLUMN IF NOT EXISTS preview_image TEXT;
    `;
    return NextResponse.json({ message: 'Table initialized successfully' });
  } catch (err: unknown) {
    const error = err as Error;
    console.error('Error initializing table:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
