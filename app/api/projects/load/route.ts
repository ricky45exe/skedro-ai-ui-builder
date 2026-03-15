import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get('projectId');
    const userId = searchParams.get('userId');

    if (!projectId || !userId) {
      return NextResponse.json({ error: 'Project ID and User ID are required' }, { status: 400 });
    }

    const result = await sql`
      SELECT *
      FROM projects
      WHERE id = ${projectId} AND user_id = ${userId}
    `;

    if (result.length === 0) {
      return NextResponse.json({ error: 'Project not found or unauthorized' }, { status: 404 });
    }

    return NextResponse.json(result[0]);
  } catch (err: unknown) {
    const error = err as Error;
    console.error('Error loading project:', error);
    return NextResponse.json({ error: error.message || 'Failed to load project' }, { status: 500 });
  }
}
