import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  CategoryGetProjectCategoriesResponse,
  CategoryGetProjectCategoriesParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { categoryGetProjectCategories } from "../operations";

export type UseCategoryGetProjectCategoriesParams = Omit<
  CategoryGetProjectCategoriesParams,
  "options"
>;

export type UseCategoryGetProjectCategoriesArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    CategoryGetProjectCategoriesResponse,
    TError,
    TData,
    UseCategoryGetProjectCategoriesParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["categoryGetProjectCategories"] as const;

export function useCategoryGetProjectCategoriesQueryKey(
  params?: UseCategoryGetProjectCategoriesParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useCategoryGetProjectCategories<
  TData = CategoryGetProjectCategoriesResponse,
  TError = unknown,
>(client: Fetcher, args: UseCategoryGetProjectCategoriesArgs<TData, TError>) {
  return useFetcherQuery<
    CategoryGetProjectCategoriesResponse,
    TError,
    TData,
    UseCategoryGetProjectCategoriesParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: categoryGetProjectCategories,
  });
}
