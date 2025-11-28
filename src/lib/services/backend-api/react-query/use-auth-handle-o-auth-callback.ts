import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  AuthHandleOAuthCallbackResponse,
  AuthHandleOAuthCallbackParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { authHandleOAuthCallback } from "../operations";

export type UseAuthHandleOAuthCallbackVariables = Omit<
  AuthHandleOAuthCallbackParams,
  "options"
>;

export type UseAuthHandleOAuthCallbackArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      AuthHandleOAuthCallbackResponse,
      TError,
      UseAuthHandleOAuthCallbackVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["authHandleOAuthCallback"] as const;

export function useAuthHandleOAuthCallback<TError = unknown>(
  client: Fetcher,
  args: UseAuthHandleOAuthCallbackArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    AuthHandleOAuthCallbackResponse,
    TError,
    UseAuthHandleOAuthCallbackVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: authHandleOAuthCallback,
  });
}
