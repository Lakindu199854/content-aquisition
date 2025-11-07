'use client';

import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    // Since the backend already set the HttpOnly cookie,
    // there's no need to read or store the token manually.
    // Just redirect the user.
    const timer = setTimeout(() => {
      router.push('/dashboard');
    }, 800); // short delay to show the loader briefly

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <Loader2 className="h-12 w-12 animate-spin text-primary" />
      <p className="mt-4 text-lg text-muted-foreground">
        Authenticating...
      </p>
    </div>
  );
}
