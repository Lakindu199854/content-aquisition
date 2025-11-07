'use client';

import { SchedulerListComponent } from '@/components/project/script-schedule/schedule-scripts-list';
import { useParams } from 'next/navigation';

export default function ScheduleScriptsPage() {
  const params = useParams();
  const projectId = params.projectId as string;

  return (
    <div className="p-4 md:p-6 space-y-6 md:space-y-8 pb-20">
      <SchedulerListComponent projectId={projectId} />
    </div>
    
  );
}