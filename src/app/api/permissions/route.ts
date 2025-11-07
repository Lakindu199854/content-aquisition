// src/app/api/permissions/route.ts
import { mockPermissions } from '@/lib/mock-data';
import { NextResponse } from 'next/server';

// GET /api/permissions
// Returns all available permissions in the system
export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return NextResponse.json(mockPermissions);
}

// POST /api/permissions
// Creates a new global permission
export async function POST(request: Request) {
  const { name, code, description } = await request.json();

  const newPermission = {
    id: `perm_${Math.floor(Math.random() * 1000)}`,
    name,
    code,
    description: description || null,
  };

  mockPermissions.push(newPermission);
  return NextResponse.json(newPermission, { status: 201 });
}