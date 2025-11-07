'use client';

import { ProjectPage } from '@/components/dashboard/project-page';

// We have removed NavigationV2, useAuth, and all the user logic
// because it is now in the layout.tsx file (the "picture frame").

export default function DashboardPage() {
  // This file now only shows the "photo" - your project cards.
  return (
    <ProjectPage />
  );
}