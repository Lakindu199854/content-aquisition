// src/app/api/projects/route.ts
import { mockMasterMetadata, mockProjects } from '@/lib/mock-data';
import { MasterMetadata, Project } from '@/types/platform';
import { NextResponse } from 'next/server';

// GET /api/projects
export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return NextResponse.json(mockProjects);
}

// POST /api/projects
export async function POST(request: Request) {
  const body = await request.json();
  
  // 1. Create the Project
  const newProject: Project = {
    id: `proj_${Math.floor(Math.random() * 1000)}`,
    name: body.name,
    description: body.description,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  mockProjects.push(newProject);

  // 2. Create the associated Metadata
  if (body.metadata && Array.isArray(body.metadata)) {
    body.metadata.forEach((meta: any) => {
      const newMeta: MasterMetadata = {
        id: `meta_${Math.floor(Math.random() * 1000)}`,
        name: meta.name,
        is_script_data: meta.is_script_data,
        type: meta.type,
        meta_value: meta.meta_value,
        project_id: newProject.id, // 3. Link it to the new project
      };
      mockMasterMetadata.push(newMeta);
    });
  }
  
  // Return the created project
  return NextResponse.json(newProject, { status: 201 });
}