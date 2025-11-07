import { NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA } from '@/constants';
import { createMiddleware } from '@straw-hat/fetcher';

export const withDeploymentId = createMiddleware((next) => async (request) => {
  if (NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA) {
    request.headers.set('X-Deployment-Id', NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA);
  }

  return next(request);
});
