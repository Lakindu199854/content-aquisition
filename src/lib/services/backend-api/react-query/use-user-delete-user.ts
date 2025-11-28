import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  UserDeleteUserResponse,
  UserDeleteUserParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { userDeleteUser } from "../operations";

export type UseUserDeleteUserVariables = Omit<UserDeleteUserParams, "options">;

export type UseUserDeleteUserArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      UserDeleteUserResponse,
      TError,
      UseUserDeleteUserVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["userDeleteUser"] as const;

export function useUserDeleteUser<TError = unknown>(
  client: Fetcher,
  args: UseUserDeleteUserArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    UserDeleteUserResponse,
    TError,
    UseUserDeleteUserVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: userDeleteUser,
  });
}
