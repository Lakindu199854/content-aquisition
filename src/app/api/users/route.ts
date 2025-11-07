// src/app/api/users/route.ts
import { mockExternalUsers, mockUsers } from '@/lib/mock-data';
import { User } from '@/types/platform';
import { NextResponse } from 'next/server';

// GET /api/users
// Returns users already inside our app
export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return NextResponse.json(mockUsers);
}

// POST /api/users
// Simulates importing an external user into our app
export async function POST(request: Request) {
  const { externalUserId } = await request.json();

  // Find the external user
  const externalUser = mockExternalUsers.find(u => u.id === externalUserId);
  if (!externalUser) {
    return NextResponse.json({ error: 'External user not found' }, { status: 404 });
  }

  // Check if user is already imported
  const existingUser = mockUsers.find(u => u.external_id === externalUserId);
  if (existingUser) {
    return NextResponse.json(existingUser); // Just return the existing user
  }

  // Create a new app user
  const newUser: User = {
    id: `user_${Math.floor(Math.random() * 1000)}`,
    external_id: externalUser.id,
    email: externalUser.email,
    is_active: externalUser.status === 'active',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  mockUsers.push(newUser); // Add to our in-memory "database"
  return NextResponse.json(newUser, { status: 201 });
}
