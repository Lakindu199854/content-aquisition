// src/app/users/layout.tsx
'use client';

import NavigationV2 from '@/components/navigation-v2';
import { UsersSettingsNav } from '@/components/users';
import { AuthUser } from '@/lib/services/backend-api/operations/components/schemas';
import { Loader2 } from 'lucide-react';
import { useSession } from 'next-auth/react'; // 1. Use next-auth's useSession
import { ReactNode } from 'react';

export default function UsersLayout({ children }: { children: ReactNode }) {
  // 2. Get the user session from next-auth
  const { data: session, status } = useSession();

  // 3. Handle the loading state
  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  } 
  
  // 4. Create the 'displayUser' from the session
  const displayUser: AuthUser = {
    id: session?.user?.id ? parseInt(session.user.id.replace('user_', '')) : 999999,
    username: session?.user?.email || 'Guest User',
    email: session?.user?.email || 'guest@primeag.com',
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationV2 user={displayUser} />
      
      <div className="container mx-auto max-w-7xl p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          
          <div className="md:col-span-1">
            <UsersSettingsNav />
          </div>
          
          <div className="md:col-span-3">
            {children} 
          </div>
        </div>
      </div>
    </div>
  );
}