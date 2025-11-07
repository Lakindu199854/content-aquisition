import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type { GetScriptByIdV1ScriptScriptIdGetParams, GetScriptByIdV1ScriptScriptIdGetResponse } from '../operations';
import { getScriptByIdV1ScriptScriptIdGet } from '../operations';

export type UseGetScriptByIdV1ScriptScriptIdGetParams = Omit<GetScriptByIdV1ScriptScriptIdGetParams, 'options'>;

export type UseGetScriptByIdV1ScriptScriptIdGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    GetScriptByIdV1ScriptScriptIdGetResponse,
    TError,
    TData,
    UseGetScriptByIdV1ScriptScriptIdGetParams
  >,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['getScriptByIdV1ScriptScriptIdGet'] as const;

export function useGetScriptByIdV1ScriptScriptIdGetQueryKey(params?: UseGetScriptByIdV1ScriptScriptIdGetParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useGetScriptByIdV1ScriptScriptIdGet<TData = GetScriptByIdV1ScriptScriptIdGetResponse, TError = unknown>(
  client: Fetcher,
  args: UseGetScriptByIdV1ScriptScriptIdGetArgs<TData, TError>,
) {
  return useFetcherQuery<
    GetScriptByIdV1ScriptScriptIdGetResponse,
    TError,
    TData,
    UseGetScriptByIdV1ScriptScriptIdGetParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: getScriptByIdV1ScriptScriptIdGet,
  });
}
