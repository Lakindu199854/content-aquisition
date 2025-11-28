import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  ProjectGetProjectMetadataConfigurationResponse,
  ProjectGetProjectMetadataConfigurationParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { projectGetProjectMetadataConfiguration } from "../operations";

export type UseProjectGetProjectMetadataConfigurationParams = Omit<
  ProjectGetProjectMetadataConfigurationParams,
  "options"
>;

export type UseProjectGetProjectMetadataConfigurationArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    ProjectGetProjectMetadataConfigurationResponse,
    TError,
    TData,
    UseProjectGetProjectMetadataConfigurationParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["projectGetProjectMetadataConfiguration"] as const;

export function useProjectGetProjectMetadataConfigurationQueryKey(
  params?: UseProjectGetProjectMetadataConfigurationParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useProjectGetProjectMetadataConfiguration<
  TData = ProjectGetProjectMetadataConfigurationResponse,
  TError = unknown,
>(
  client: Fetcher,
  args: UseProjectGetProjectMetadataConfigurationArgs<TData, TError>,
) {
  return useFetcherQuery<
    ProjectGetProjectMetadataConfigurationResponse,
    TError,
    TData,
    UseProjectGetProjectMetadataConfigurationParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: projectGetProjectMetadataConfiguration,
  });
}
