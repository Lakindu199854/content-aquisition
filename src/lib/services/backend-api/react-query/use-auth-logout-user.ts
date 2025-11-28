import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  AuthLogoutUserResponse,
  AuthLogoutUserParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { authLogoutUser } from "../operations";

export type UseAuthLogoutUserVariables = Omit<AuthLogoutUserParams, "options">;

export type UseAuthLogoutUserArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      AuthLogoutUserResponse,
      TError,
      UseAuthLogoutUserVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["authLogoutUser"] as const;

export function useAuthLogoutUser<TError = unknown>(
  client: Fetcher,
  args: UseAuthLogoutUserArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    AuthLogoutUserResponse,
    TError,
    UseAuthLogoutUserVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: authLogoutUser,
  });
}
