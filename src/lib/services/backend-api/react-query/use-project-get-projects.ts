import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  ProjectGetProjectsResponse,
  ProjectGetProjectsParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { projectGetProjects } from "../operations";

export type UseProjectGetProjectsParams = Omit<
  ProjectGetProjectsParams,
  "options"
>;

export type UseProjectGetProjectsArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    ProjectGetProjectsResponse,
    TError,
    TData,
    UseProjectGetProjectsParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["projectGetProjects"] as const;

export function useProjectGetProjectsQueryKey(
  params?: UseProjectGetProjectsParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useProjectGetProjects<
  TData = ProjectGetProjectsResponse,
  TError = unknown,
>(client: Fetcher, args: UseProjectGetProjectsArgs<TData, TError>) {
  return useFetcherQuery<
    ProjectGetProjectsResponse,
    TError,
    TData,
    UseProjectGetProjectsParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: projectGetProjects,
  });
}
