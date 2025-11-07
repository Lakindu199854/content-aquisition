import { composeMiddleware, createMiddleware, fetcher } from '@straw-hat/fetcher';
import { baseUrl } from '@straw-hat/fetcher/middlewares/base-url';
import { errorHandler } from '@straw-hat/fetcher/middlewares/error-handler';
import { cookies } from 'next/headers';
import { withDeploymentId } from './helpers';

function prepareRequest() {
  return createMiddleware((next) => async (request) => {
    const token = (await cookies()).get('_token')?.value;

    if (token) {
      request.headers.set('Authorization', `Bearer ${token}`);
    }

    if (request.body instanceof FormData) {
      request.headers.delete('content-type');
    } else {
      request.headers.set('content-type', 'application/json');
    }

    return next(request);
  });
}

export function createServerClient(opts: { url: string }) {
  return fetcher({
    middleware: composeMiddleware(baseUrl(opts.url), withDeploymentId, prepareRequest(), errorHandler()),
  });
}
