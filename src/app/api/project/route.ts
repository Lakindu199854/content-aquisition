// src/app/api/external/users/route.ts
import { mockExternalUsers } from '@/lib/mock-data';
import { NextResponse } from 'next/server';

export async function GET() {
  // This simulates fetching the full user list from the external org
  return NextResponse.json(mockExternalUsers);
}