import { FetcherError } from '@straw-hat/fetcher';

export type BackendErrorDetailResponse = {
  detail:
    | string
    | Array<{
        loc: string[];
        msg: string;
      }>;
};

export type BackendApiError = FetcherError<BackendErrorDetailResponse>;

export function isBackendApiError(error: unknown): error is BackendApiError {
  return error instanceof FetcherError && 'detail' in error.body;
}
