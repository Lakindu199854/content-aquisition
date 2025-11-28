import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type CategoryUpdateProjectCategoriesPathParams = {
  [key: string]: unknown;

  project: number;
};

export type CategoryUpdateProjectCategoriesBodyParams = {
  [key: string]: unknown;

  category_ids: Array<number>;
};

export type CategoryUpdateProjectCategoriesParams = Pick<
  OperationParams<
    CategoryUpdateProjectCategoriesPathParams,
    never,
    CategoryUpdateProjectCategoriesBodyParams
  >,
  "options" | "body" | "path"
>;

export type CategoryUpdateProjectCategoriesResponse = {
  [key: string]: unknown;

  message?: string;

  data?: Array<Record<string, unknown>>;
};

export function categoryUpdateProjectCategoriesUrlPath(
  params: Omit<CategoryUpdateProjectCategoriesParams, "options">,
) {
  return createUrlPath<CategoryUpdateProjectCategoriesPathParams, never>(
    "/v1/categories/{project}/update",
    params,
  );
}

export async function categoryUpdateProjectCategories(
  client: Fetcher,
  params: CategoryUpdateProjectCategoriesParams,
): Promise<CategoryUpdateProjectCategoriesResponse> {
  const url = categoryUpdateProjectCategoriesUrlPath(params);

  const response = await client(url, {
    method: "POST",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
