// src/providers/index.tsx
'use client';

import { SidebarProvider } from '@/contexts/sidebar-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { SessionProvider } from 'next-auth/react';
import { useState } from 'react';
import { Toaster } from 'sonner';

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 5 * 60 * 1000,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    // 4. Wrap the entire app in SessionProvider
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        <SidebarProvider>
          {children}
          <Toaster />
          <ReactQueryDevtools initialIsOpen={false} />
        </SidebarProvider>
      </QueryClientProvider>
    </SessionProvider>
  );
}