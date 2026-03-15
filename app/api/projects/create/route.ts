import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { userId, projectName, previewImage } = await request.json();

    if (!userId || !projectName) {
      return NextResponse.json({ error: 'User ID and Project Name are required' }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO projects (user_id, project_name, layout_json, preview_image)
      VALUES (${userId}, ${projectName}, '{}'::jsonb, ${previewImage || null})
      RETURNING *
    `;

    return NextResponse.json(result[0]);
  } catch (err: unknown) {
    const error = err as Error;
    console.error('Error creating project:', error);
    return NextResponse.json({ error: error.message || 'Failed to create project' }, { status: 500 });
  }
}
