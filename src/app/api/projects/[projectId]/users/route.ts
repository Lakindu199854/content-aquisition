// src/app/api/projects/[projectId]/users/route.ts
import { mockRoles, mockUserProjectRoles, mockUsers } from '@/lib/mock-data';
import { NextResponse } from 'next/server';

// GET /api/projects/:projectId/users
// Returns users assigned to this project, including their role
export async function GET(
  request: Request,
  { params }: { params: { projectId: string } }
) {
  const projectId = params.projectId;

  // Find all assignments for this project
  const assignments = mockUserProjectRoles.filter(
    (upr) => upr.project_id === projectId
  );

  // Join with user and role data
  const projectUsers = assignments.map((assignment) => {
    const user = mockUsers.find((u) => u.id === assignment.user_id);
    const role = mockRoles.find((r) => r.id === assignment.role_id);
    return {
      ...user,
      assignmentId: assignment.id,
      role: role?.name || 'Unknown Role',
    };
  });

  return NextResponse.json(projectUsers);
}