import { NEXT_PUBLIC_API_BASE_URL_PRODUCTION } from '@/constants';
import { createClient } from '@/lib/services/backend-api/http-client';
import { Fetcher } from '@straw-hat/fetcher';

// Use a different approach - create a client that works in all environments
let client: Fetcher;

if (typeof window === 'undefined') {
  // In SSR/build environment, use a minimal client with doNothing middleware
  client = (_url: string) => {
    // Return a Promise that resolves with a minimal Response-like object
    return Promise.resolve({
      ok: true,
      status: 200,
      json: () => Promise.resolve([]),
      text: () => Promise.resolve(''),
      headers: new Headers(),
    } as Response);
  };
} else {
  // In browser environment, create the real client
  client = createClient({
    url: NEXT_PUBLIC_API_BASE_URL_PRODUCTION,
  });
}

export const PrimeAGAppClient = client;
