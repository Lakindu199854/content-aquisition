import type { Fetcher } from '@straw-hat/fetcher';
import type { UseFetcherQueryArgs } from '@straw-hat/react-query-fetcher';
import { createQueryKey, useFetcherQuery } from '@straw-hat/react-query-fetcher';
import type { ListScriptsV1ScriptGetParams, ListScriptsV1ScriptGetResponse } from '../operations';
import { listScriptsV1ScriptGet } from '../operations';

export type UseListScriptsV1ScriptGetParams = Omit<ListScriptsV1ScriptGetParams, 'options'>;

export type UseListScriptsV1ScriptGetArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<ListScriptsV1ScriptGetResponse, TError, TData, UseListScriptsV1ScriptGetParams>,
  'queryKey' | 'endpoint'
>;

const QUERY_KEY = ['listScriptsV1ScriptGet'] as const;

export function useListScriptsV1ScriptGetQueryKey(params?: UseListScriptsV1ScriptGetParams) {
  return createQueryKey(QUERY_KEY, params);
}

export function useListScriptsV1ScriptGet<TData = ListScriptsV1ScriptGetResponse, TError = unknown>(
  client: Fetcher,
  args: UseListScriptsV1ScriptGetArgs<TData, TError>,
) {
  return useFetcherQuery<ListScriptsV1ScriptGetResponse, TError, TData, UseListScriptsV1ScriptGetParams>(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: listScriptsV1ScriptGet,
  });
}
