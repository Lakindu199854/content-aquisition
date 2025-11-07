// src/app/api/roles/route.ts
import { mockRolePermissions, mockRoles } from '@/lib/mock-data';
import { Role } from '@/types/platform';
import { NextResponse } from 'next/server';

// GET /api/roles
// Returns all roles (system and project-specific)
export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 200));
  // In a real app, you might filter by project_id query param
  return NextResponse.json(mockRoles);
}

// POST /api/roles
// Creates a new role
export async function POST(request: Request) {
  const { name, code, description, projectId, permissions } = await request.json();

  const newRole: Role = {
    id: `role_${Math.floor(Math.random() * 1000)}`,
    project_id: projectId || null,
    name,
    code,
    description: description || null,
    is_system_role: !projectId,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  mockRoles.push(newRole);

  // Also create the RolePermission links
  if (permissions && Array.isArray(permissions)) {
    permissions.forEach((permId: string) => {
      mockRolePermissions.push({
        id: `rp_${Math.floor(Math.random() * 1000)}`,
        role_id: newRole.id,
        permission_id: permId,
      });
    });
  }

  return NextResponse.json(newRole, { status: 201 });
}