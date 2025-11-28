import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type SupportGenerateFileDownloadUrlPathParams = {
  [key: string]: unknown;
  /**
   * @format uuid
   */
  file_id: string;
};

export type SupportGenerateFileDownloadUrlParams = Pick<
  OperationParams<SupportGenerateFileDownloadUrlPathParams, never, never>,
  "options" | "path"
>;

export type SupportGenerateFileDownloadUrlResponse = {
  [key: string]: unknown;

  status?: string;
  /**
   * Presigned S3 URL valid for 10 minutes
   */
  data?: string;
};

export function supportGenerateFileDownloadUrlUrlPath(
  params: Omit<SupportGenerateFileDownloadUrlParams, "options">,
) {
  return createUrlPath<SupportGenerateFileDownloadUrlPathParams, never>(
    "/v1/support/files/{file_id}/download-url",
    params,
  );
}

export async function supportGenerateFileDownloadUrl(
  client: Fetcher,
  params: SupportGenerateFileDownloadUrlParams,
): Promise<SupportGenerateFileDownloadUrlResponse> {
  const url = supportGenerateFileDownloadUrlUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
