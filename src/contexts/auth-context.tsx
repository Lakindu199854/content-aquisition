'use client';

import { AuthUser } from '@/lib/services/backend-api/operations/components/schemas';
import { useSession } from 'next-auth/react';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

type AuthContextType = {
  user: AuthUser | null;
  roles: string[];
  isLoading: boolean;
  error: Error | null;
  refreshUser: () => Promise<void>;
  isAuthenticated: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [roles, setRoles] = useState<string[]>([]);

  const isLoading = status === 'loading';
  const isAuthenticated = !!session;

  useEffect(() => {
    if (session?.user) {
      // Convert NextAuth session user to AuthUser format
      const authUser: AuthUser = {
        id: parseInt(session.user.id) || 999999,
        username: session.user.name || session.user.email?.split('@')[0] || 'User',
        email: session.user.email || '',
      };
      
      setUser(authUser);
      // Extract roles from session if available
      setRoles((session.user as any).permissions || []);
      setError(null);
    } else {
      setUser(null);
      setRoles([]);
    }
  }, [session]);

  const refreshUser = async () => {
    // With NextAuth, we don't need to manually refresh
    // The session will update automatically
    return Promise.resolve();
  };

  return (
    <AuthContext.Provider value={{ user, roles, isLoading, error, refreshUser, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}
