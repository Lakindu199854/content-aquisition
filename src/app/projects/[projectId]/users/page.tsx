'use client';

import ProjectUserManagement from '@/components/project/ProjectUserManagement';
import { useParams } from 'next/navigation';

export default function ProjectUsersPage() {
  const params = useParams();
  const projectId = params?.projectId as string | undefined;

  return (
    <div className="p-4 md:p-6">
      <ProjectUserManagement projectId={projectId} />
    </div>
  );
}