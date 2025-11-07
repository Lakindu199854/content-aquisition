import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type {
  GetScriptsByCategoryV1ScriptByCategoryCategoryGetParams,
  GetScriptsByCategoryV1ScriptByCategoryCategoryGetResponse,
} from '../operations';
import { getScriptsByCategoryV1ScriptByCategoryCategoryGet } from '../operations';

export type UseGetScriptsByCategoryV1ScriptByCategoryCategoryGetParams = Omit<
  GetScriptsByCategoryV1ScriptByCategoryCategoryGetParams,
  'options'
>;

export type UseGetScriptsByCategoryV1ScriptByCategoryCategoryGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    GetScriptsByCategoryV1ScriptByCategoryCategoryGetResponse,
    TError,
    TData,
    UseGetScriptsByCategoryV1ScriptByCategoryCategoryGetParams
  >,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['getScriptsByCategoryV1ScriptByCategoryCategoryGet'] as const;

export function useGetScriptsByCategoryV1ScriptByCategoryCategoryGetQueryKey(
  params?: UseGetScriptsByCategoryV1ScriptByCategoryCategoryGetParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useGetScriptsByCategoryV1ScriptByCategoryCategoryGet<
  TData = GetScriptsByCategoryV1ScriptByCategoryCategoryGetResponse,
  TError = unknown,
>(client: Fetcher, args: UseGetScriptsByCategoryV1ScriptByCategoryCategoryGetArgs<TData, TError>) {
  return useFetcherQuery<
    GetScriptsByCategoryV1ScriptByCategoryCategoryGetResponse,
    TError,
    TData,
    UseGetScriptsByCategoryV1ScriptByCategoryCategoryGetParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: getScriptsByCategoryV1ScriptByCategoryCategoryGet,
  });
}
