import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  ProjectGetProjectByIdResponse,
  ProjectGetProjectByIdParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { projectGetProjectById } from "../operations";

export type UseProjectGetProjectByIdParams = Omit<
  ProjectGetProjectByIdParams,
  "options"
>;

export type UseProjectGetProjectByIdArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    ProjectGetProjectByIdResponse,
    TError,
    TData,
    UseProjectGetProjectByIdParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["projectGetProjectById"] as const;

export function useProjectGetProjectByIdQueryKey(
  params?: UseProjectGetProjectByIdParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useProjectGetProjectById<
  TData = ProjectGetProjectByIdResponse,
  TError = unknown,
>(client: Fetcher, args: UseProjectGetProjectByIdArgs<TData, TError>) {
  return useFetcherQuery<
    ProjectGetProjectByIdResponse,
    TError,
    TData,
    UseProjectGetProjectByIdParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: projectGetProjectById,
  });
}
