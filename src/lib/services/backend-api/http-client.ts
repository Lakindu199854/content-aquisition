import { Middleware, composeMiddleware, createMiddleware, fetcher } from '@straw-hat/fetcher';
import { baseUrl } from '@straw-hat/fetcher/middlewares/base-url';
import { doNothing } from '@straw-hat/fetcher/middlewares/do-nothing';
import { errorHandler } from '@straw-hat/fetcher/middlewares/error-handler';
import { withDeploymentId } from './helpers';

function prepareRequest() {
  return createMiddleware((next) => (request) => {
    const token = globalThis.window?.localStorage.getItem('Bearer');
    if (token) {
      request.headers.set('Authorization', `Bearer ${token}`);
    }

    if (request.body instanceof FormData) {
      request.headers.delete('content-type');
    } else {
      request.headers.set('content-type', 'application/json');
    }

    request.mode = 'cors';
    request.credentials = 'include';

    return next(request);
  });
}

export function createClient(opts: { url: string; middleware?: Middleware<any, any> }) {
  const middleware = opts.middleware ?? doNothing;

  return fetcher({
    middleware: composeMiddleware(baseUrl(opts.url), prepareRequest(), withDeploymentId, errorHandler(), middleware),
  });
}
