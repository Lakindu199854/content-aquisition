import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type {
  GetAuthorizeUrlV1AuthAuthorizeUrlGetParams,
  GetAuthorizeUrlV1AuthAuthorizeUrlGetResponse,
} from '../operations';
import { getAuthorizeUrlV1AuthAuthorizeUrlGet } from '../operations';

export type UseGetAuthorizeUrlV1AuthAuthorizeUrlGetParams = Omit<GetAuthorizeUrlV1AuthAuthorizeUrlGetParams, 'options'>;

export type UseGetAuthorizeUrlV1AuthAuthorizeUrlGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    GetAuthorizeUrlV1AuthAuthorizeUrlGetResponse,
    TError,
    TData,
    UseGetAuthorizeUrlV1AuthAuthorizeUrlGetParams
  >,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['getAuthorizeUrlV1AuthAuthorizeUrlGet'] as const;

export function useGetAuthorizeUrlV1AuthAuthorizeUrlGetQueryKey(
  params?: UseGetAuthorizeUrlV1AuthAuthorizeUrlGetParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useGetAuthorizeUrlV1AuthAuthorizeUrlGet<
  TData = GetAuthorizeUrlV1AuthAuthorizeUrlGetResponse,
  TError = unknown,
>(client: Fetcher, args: UseGetAuthorizeUrlV1AuthAuthorizeUrlGetArgs<TData, TError>) {
  return useFetcherQuery<
    GetAuthorizeUrlV1AuthAuthorizeUrlGetResponse,
    TError,
    TData,
    UseGetAuthorizeUrlV1AuthAuthorizeUrlGetParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: getAuthorizeUrlV1AuthAuthorizeUrlGet,
  });
}
