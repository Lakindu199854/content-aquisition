// src/app/api/assign/user-project-role/route.ts
import { mockUserProjectRoles } from '@/lib/mock-data';
import { UserProjectRole } from '@/types/platform';
import { NextResponse } from 'next/server';

// POST /api/assign/user-project-role
// Assigns a user to a project with a specific role
export async function POST(request: Request) {
  const { userId, projectId, roleId } = await request.json();

  if (!userId || !projectId || !roleId) {
    return NextResponse.json(
      { error: 'userId, projectId, and roleId are required' },
      { status: 400 }
    );
  }

  // Check if this assignment already exists
  const existing = mockUserProjectRoles.find(
    (upr) =>
      upr.user_id === userId &&
      upr.project_id === projectId &&
      upr.role_id === roleId
  );

  if (existing) {
    return NextResponse.json(existing);
  }

  const newAssignment: UserProjectRole = {
    id: `upr_${Math.floor(Math.random() * 1000)}`,
    user_id: userId,
    project_id: projectId,
    role_id: roleId,
    assigned_by: 'user_1', // Mock: assigned by the admin
    created_at: new Date().toISOString(),
  };

  mockUserProjectRoles.push(newAssignment);
  return NextResponse.json(newAssignment, { status: 201 });
}