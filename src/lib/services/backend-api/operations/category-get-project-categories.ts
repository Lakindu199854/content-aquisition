import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type CategoryGetProjectCategoriesPathParams = {
  [key: string]: unknown;

  project: number;
};

export type CategoryGetProjectCategoriesParams = Pick<
  OperationParams<CategoryGetProjectCategoriesPathParams, never, never>,
  "options" | "path"
>;

export type CategoryGetProjectCategoriesResponse = Array<
  Record<string, unknown>
>;

export function categoryGetProjectCategoriesUrlPath(
  params: Omit<CategoryGetProjectCategoriesParams, "options">,
) {
  return createUrlPath<CategoryGetProjectCategoriesPathParams, never>(
    "/v1/categories/{project}/get",
    params,
  );
}

export async function categoryGetProjectCategories(
  client: Fetcher,
  params: CategoryGetProjectCategoriesParams,
): Promise<CategoryGetProjectCategoriesResponse> {
  const url = categoryGetProjectCategoriesUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
