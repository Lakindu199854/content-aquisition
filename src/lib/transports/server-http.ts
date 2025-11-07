import { NEXT_PUBLIC_API_BASE_URL_PRODUCTION } from '@/constants';
import { createServerClient } from '../services/backend-api/server-client';

export const PrimeAGAppServerClient = createServerClient({
  url: NEXT_PUBLIC_API_BASE_URL_PRODUCTION,
});
