'use client';

import { AppSidebar } from '@/components/app-sidebar';
import NavigationV2 from '@/components/navigation-v2';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { AuthProvider, useAuth } from '@/contexts/auth-context';
import { AuthUser } from '@/lib/services/backend-api/operations/components/schemas';
import { useParams } from 'next/navigation';
import { ReactNode } from 'react';

function ProjectDashboardContent({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();
  const params = useParams();
  const projectId = params.projectId as string | undefined;

  const displayUser: AuthUser = user || {
    id: 999999,
    username: 'Guest User',
    email: 'guest@primeag.com',
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div >
      {/* Sidebar + Content */}
      <SidebarProvider>
        <AppSidebar userInfo={displayUser} projectId={projectId} />
        <SidebarInset>
          <div className="min-h-screen bg-background">
            <NavigationV2 user={displayUser} />
            {children}
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

export default function ProjectDashboardLayout({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <ProjectDashboardContent>{children}</ProjectDashboardContent>
    </AuthProvider>
  );
}