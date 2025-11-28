import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ProjectGetProjectMetadataConfigurationPathParams = {
  [key: string]: unknown;

  id: number;
};

export type ProjectGetProjectMetadataConfigurationQueryParams = {
  [key: string]: unknown;
  /**
   * Filter to only return filterable metadata fields
   */
  filter?: boolean;
};

export type ProjectGetProjectMetadataConfigurationParams = Pick<
  OperationParams<
    ProjectGetProjectMetadataConfigurationPathParams,
    ProjectGetProjectMetadataConfigurationQueryParams,
    never
  >,
  "options" | "path" | "query"
>;

export type ProjectGetProjectMetadataConfigurationResponse = {
  [key: string]: unknown;

  message?: string;

  data?: Array<Record<string, unknown>>;
};

export function projectGetProjectMetadataConfigurationUrlPath(
  params: Omit<ProjectGetProjectMetadataConfigurationParams, "options">,
) {
  return createUrlPath<
    ProjectGetProjectMetadataConfigurationPathParams,
    ProjectGetProjectMetadataConfigurationQueryParams
  >("/v1/projects/{id}/meta", params);
}

export async function projectGetProjectMetadataConfiguration(
  client: Fetcher,
  params: ProjectGetProjectMetadataConfigurationParams,
): Promise<ProjectGetProjectMetadataConfigurationResponse> {
  const url = projectGetProjectMetadataConfigurationUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
