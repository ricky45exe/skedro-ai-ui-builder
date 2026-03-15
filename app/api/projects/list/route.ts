import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    const projects = await sql`
      SELECT id, project_name, preview_image, created_at, updated_at
      FROM projects
      WHERE user_id = ${userId}
      ORDER BY updated_at DESC
    `;

    return NextResponse.json(projects);
  } catch (err: unknown) {
    const error = err as Error;
    console.error('Error fetching projects:', error);
    return NextResponse.json({ error: error.message || 'Failed to fetch projects' }, { status: 500 });
  }
}
