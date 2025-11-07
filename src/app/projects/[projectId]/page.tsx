'use client';

import { StatisticsComponent } from '@/components/project/project-dashboard/statistics-visual-component';

export default function ProjectDashboard() {



  return (
    <div>
     

      <div className="p-4 md:p-6 space-y-6 md:space-y-8 pb-20">
        {/* Title */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            
          </div>
        </div>

        {/* Statistics Section */}
        <div className="w-full">
          <StatisticsComponent />
        </div>


      </div>

    </div>
  );
}