import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  CategoryUpdateProjectCategoriesResponse,
  CategoryUpdateProjectCategoriesParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { categoryUpdateProjectCategories } from "../operations";

export type UseCategoryUpdateProjectCategoriesVariables = Omit<
  CategoryUpdateProjectCategoriesParams,
  "options"
>;

export type UseCategoryUpdateProjectCategoriesArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      CategoryUpdateProjectCategoriesResponse,
      TError,
      UseCategoryUpdateProjectCategoriesVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["categoryUpdateProjectCategories"] as const;

export function useCategoryUpdateProjectCategories<TError = unknown>(
  client: Fetcher,
  args: UseCategoryUpdateProjectCategoriesArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    CategoryUpdateProjectCategoriesResponse,
    TError,
    UseCategoryUpdateProjectCategoriesVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: categoryUpdateProjectCategories,
  });
}
