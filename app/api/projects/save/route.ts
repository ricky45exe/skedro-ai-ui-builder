import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { projectId, userId, layoutJson, previewImage } = await request.json();

    if (!projectId || !userId || !layoutJson) {
      return NextResponse.json({ error: 'Project ID, User ID, and Layout JSON are required' }, { status: 400 });
    }

    const result = await sql`
      UPDATE projects
      SET 
        layout_json = ${JSON.stringify(layoutJson)}::jsonb, 
        preview_image = ${previewImage || null},
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ${projectId} AND user_id = ${userId}
      RETURNING *
    `;

    if (result.length === 0) {
      return NextResponse.json({ error: 'Project not found or unauthorized' }, { status: 404 });
    }

    return NextResponse.json(result[0]);
  } catch (err: unknown) {
    const error = err as Error;
    console.error('Error saving project:', error);
    return NextResponse.json({ error: error.message || 'Failed to save project' }, { status: 500 });
  }
}
