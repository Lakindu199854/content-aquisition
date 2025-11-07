import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type {
  OauthCallbackV1AuthOauthCallbackGetParams,
  OauthCallbackV1AuthOauthCallbackGetResponse,
} from '../operations';
import { oauthCallbackV1AuthOauthCallbackGet } from '../operations';

export type UseOauthCallbackV1AuthOauthCallbackGetParams = Omit<OauthCallbackV1AuthOauthCallbackGetParams, 'options'>;

export type UseOauthCallbackV1AuthOauthCallbackGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    OauthCallbackV1AuthOauthCallbackGetResponse,
    TError,
    TData,
    UseOauthCallbackV1AuthOauthCallbackGetParams
  >,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['oauthCallbackV1AuthOauthCallbackGet'] as const;

export function useOauthCallbackV1AuthOauthCallbackGetQueryKey(params?: UseOauthCallbackV1AuthOauthCallbackGetParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useOauthCallbackV1AuthOauthCallbackGet<
  TData = OauthCallbackV1AuthOauthCallbackGetResponse,
  TError = unknown,
>(client: Fetcher, args: UseOauthCallbackV1AuthOauthCallbackGetArgs<TData, TError>) {
  return useFetcherQuery<
    OauthCallbackV1AuthOauthCallbackGetResponse,
    TError,
    TData,
    UseOauthCallbackV1AuthOauthCallbackGetParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: oauthCallbackV1AuthOauthCallbackGet,
  });
}
