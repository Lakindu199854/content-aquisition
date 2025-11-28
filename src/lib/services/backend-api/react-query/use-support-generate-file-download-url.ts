import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  SupportGenerateFileDownloadUrlResponse,
  SupportGenerateFileDownloadUrlParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { supportGenerateFileDownloadUrl } from "../operations";

export type UseSupportGenerateFileDownloadUrlParams = Omit<
  SupportGenerateFileDownloadUrlParams,
  "options"
>;

export type UseSupportGenerateFileDownloadUrlArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    SupportGenerateFileDownloadUrlResponse,
    TError,
    TData,
    UseSupportGenerateFileDownloadUrlParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["supportGenerateFileDownloadUrl"] as const;

export function useSupportGenerateFileDownloadUrlQueryKey(
  params?: UseSupportGenerateFileDownloadUrlParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useSupportGenerateFileDownloadUrl<
  TData = SupportGenerateFileDownloadUrlResponse,
  TError = unknown,
>(client: Fetcher, args: UseSupportGenerateFileDownloadUrlArgs<TData, TError>) {
  return useFetcherQuery<
    SupportGenerateFileDownloadUrlResponse,
    TError,
    TData,
    UseSupportGenerateFileDownloadUrlParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: supportGenerateFileDownloadUrl,
  });
}
