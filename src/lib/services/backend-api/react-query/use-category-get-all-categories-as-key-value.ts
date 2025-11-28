import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  CategoryGetAllCategoriesAsKeyValueResponse,
  CategoryGetAllCategoriesAsKeyValueParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { categoryGetAllCategoriesAsKeyValue } from "../operations";

export type UseCategoryGetAllCategoriesAsKeyValueParams = Omit<
  CategoryGetAllCategoriesAsKeyValueParams,
  "options"
>;

export type UseCategoryGetAllCategoriesAsKeyValueArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    CategoryGetAllCategoriesAsKeyValueResponse,
    TError,
    TData,
    UseCategoryGetAllCategoriesAsKeyValueParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["categoryGetAllCategoriesAsKeyValue"] as const;

export function useCategoryGetAllCategoriesAsKeyValueQueryKey(
  params?: UseCategoryGetAllCategoriesAsKeyValueParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useCategoryGetAllCategoriesAsKeyValue<
  TData = CategoryGetAllCategoriesAsKeyValueResponse,
  TError = unknown,
>(
  client: Fetcher,
  args: UseCategoryGetAllCategoriesAsKeyValueArgs<TData, TError>,
) {
  return useFetcherQuery<
    CategoryGetAllCategoriesAsKeyValueResponse,
    TError,
    TData,
    UseCategoryGetAllCategoriesAsKeyValueParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: categoryGetAllCategoriesAsKeyValue,
  });
}
