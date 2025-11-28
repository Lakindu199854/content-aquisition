import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type CategoryGetAllCategoriesAsKeyValueParams = Pick<
  OperationParams<never, never, never>,
  "options"
>;

export type CategoryGetAllCategoriesAsKeyValueResponse = Record<
  string,
  unknown
>;

export function categoryGetAllCategoriesAsKeyValueUrlPath(
  params: Omit<CategoryGetAllCategoriesAsKeyValueParams, "options">,
) {
  return createUrlPath<never, never>("/v1/categories", params);
}

export async function categoryGetAllCategoriesAsKeyValue(
  client: Fetcher,
  params: CategoryGetAllCategoriesAsKeyValueParams,
): Promise<CategoryGetAllCategoriesAsKeyValueResponse> {
  const url = categoryGetAllCategoriesAsKeyValueUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
