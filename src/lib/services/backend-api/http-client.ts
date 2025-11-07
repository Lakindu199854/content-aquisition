import { Middleware, composeMiddleware, createMiddleware, fetcher } from '@straw-hat/fetcher';
import { baseUrl } from '@straw-hat/fetcher/middlewares/base-url';
import { doNothing } from '@straw-hat/fetcher/middlewares/do-nothing';
import { errorHandler } from '@straw-hat/fetcher/middlewares/error-handler';
import { withDeploymentId } from './helpers';

function prepareRequest() {
  return createMiddleware((next) => (request) => {
    var token = globalThis.window?.localStorage.getItem('Bearer');
    token = '4932f9c2d44cbd6cc09e83a47019329ba7b55ff899dda3d8064003365037a3d3504c8e1665b0a057';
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
