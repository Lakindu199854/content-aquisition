// src/lib/api-client.ts
import axios from 'axios';

/**
 * A simple Axios client for calling our own mock API routes
 * in the /app/api/ directory.
 *
 * Auth is handled automatically by next-auth's secure cookie.
 */
export const apiClient = axios.create({
  baseURL: '/api',
});

// We have removed the old localStorage interceptor
// as it is no longer needed.