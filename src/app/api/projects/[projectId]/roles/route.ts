// src/app/api/projects/[projectId]/roles/route.ts
import { mockRoles } from '@/lib/mock-data';
import { NextResponse } from 'next/server';

// GET /api/projects/:projectId/roles
// Returns roles for a specific project (and system roles)
export async function GET(
  request: Request,
  { params }: { params: { projectId: string } }
) {
  const projectId = params.projectId;

  // Find roles specific to this project OR system-wide roles
  const projectRoles = mockRoles.filter(
    (role) => role.project_id === projectId || role.is_system_role
  );

  return NextResponse.json(projectRoles);
}