import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type {
  GetScriptsByDomainV1ScriptByDomainDomainGetParams,
  GetScriptsByDomainV1ScriptByDomainDomainGetResponse,
} from '../operations';
import { getScriptsByDomainV1ScriptByDomainDomainGet } from '../operations';

export type UseGetScriptsByDomainV1ScriptByDomainDomainGetParams = Omit<
  GetScriptsByDomainV1ScriptByDomainDomainGetParams,
  'options'
>;

export type UseGetScriptsByDomainV1ScriptByDomainDomainGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    GetScriptsByDomainV1ScriptByDomainDomainGetResponse,
    TError,
    TData,
    UseGetScriptsByDomainV1ScriptByDomainDomainGetParams
  >,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['getScriptsByDomainV1ScriptByDomainDomainGet'] as const;

export function useGetScriptsByDomainV1ScriptByDomainDomainGetQueryKey(
  params?: UseGetScriptsByDomainV1ScriptByDomainDomainGetParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useGetScriptsByDomainV1ScriptByDomainDomainGet<
  TData = GetScriptsByDomainV1ScriptByDomainDomainGetResponse,
  TError = unknown,
>(client: Fetcher, args: UseGetScriptsByDomainV1ScriptByDomainDomainGetArgs<TData, TError>) {
  return useFetcherQuery<
    GetScriptsByDomainV1ScriptByDomainDomainGetResponse,
    TError,
    TData,
    UseGetScriptsByDomainV1ScriptByDomainDomainGetParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: getScriptsByDomainV1ScriptByDomainDomainGet,
  });
}
