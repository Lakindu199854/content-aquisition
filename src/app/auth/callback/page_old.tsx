'use client';

import Loader from '@/components/Loader';
import { oauthCallbackV1AuthOauthCallbackGet } from '@/lib/services/backend-api/operations';
import { PrimeAGAppClient } from '@/lib/transports/http';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function AuthCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const hasRun = useRef(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    const code = searchParams.get('code');
    const state = searchParams.get('state');
    const oauthError = searchParams.get('error');

    if (oauthError) {
      setError(`OAuth error: ${oauthError}`);
      return;
    }

    if (!code || !state) {
      setError('Missing code or state from OAuth provider.');
      return;
    }

    const completeOAuth = async () => {
      try {
        await oauthCallbackV1AuthOauthCallbackGet(PrimeAGAppClient, {
          query: { code, state },
        });
        router.push('/dashboard');
      } catch (err) {
        console.error('OAuth callback error:', err);
        setError('Something went wrong during authentication.');
      }
    };

    completeOAuth();
  }, [searchParams, router]);

  return (
    <div className="h-screen w-screen bg-white flex items-center justify-center">
      {error ? (
        <p className="text-red-600 text-lg">{error}</p>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <Loader />
          <p className="text-gray-600">Loading...</p>
        </div>
      )}
    </div>
  );
}
