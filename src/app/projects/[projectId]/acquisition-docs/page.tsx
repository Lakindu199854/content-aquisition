'use client';

import { AcquisitionDocsComponent } from '@/components/project/acquisition-docs/acquisition-docs-component';

export default function AcquisitionDocsPage() {





  return (
    <div>
      <div className="p-4 md:p-6 space-y-6 md:space-y-8 pb-20">
        {/* Title */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Acquisition Documents</h1>
          </div>
        </div>

        {/* Acquisition Documents Section */}
        <div className="w-full">
          <AcquisitionDocsComponent />
        </div>
      </div>
    </div>
  );
}