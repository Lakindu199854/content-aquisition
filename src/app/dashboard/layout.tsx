'use client';

import NavigationV2 from '@/components/navigation-v2';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { AuthProvider, useAuth } from '@/contexts/auth-context';
import { AuthUser } from '@/lib/services/backend-api/operations/components/schemas';
import { ReactNode } from 'react';

function DashboardContent({ children }: { children: ReactNode }) {
  // Use your own useAuth() hook
  const { user, isLoading } = useAuth();

  // Display loading spinner while /v1/auth/me is fetching
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-sm text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Provide a fallback guest user if no user is available
  const displayUser: AuthUser = user || {
    id: 999999,
    username: 'Guest User',
    email: 'guest@primeag.com',
  };

  return (
    <SidebarProvider>
      <SidebarInset>
        <div className="min-h-screen bg-background">
          {/* Navigation bar (header) */}
          <NavigationV2 user={displayUser} />

          {/* Page content */}
          <div className="p-4 md:p-6 space-y-6 md:space-y-8 pb-20">
            {children}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  // ✅ Wrap the content in your AuthProvider (not NextAuth)
  return (
    <AuthProvider>
      <DashboardContent>{children}</DashboardContent>
    </AuthProvider>
  );
}
