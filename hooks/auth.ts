import { authApi } from "@/lib/api";
import { MutationOptions, mutationOptions, queryOptions, UseQueryOptions } from "@tanstack/react-query";

const verifyEmailQuery = (token: string, options?: Partial<UseQueryOptions<Awaited<ReturnType<typeof authApi.verifyEmail>>>>) => {
  return queryOptions({
    ...options,
    queryKey: ['auth-verify-email'],
    queryFn: () => authApi.verifyEmail(token),
  })
}

const signOutMutation = (options?: MutationOptions<Awaited<ReturnType<typeof authApi.signOut>>>) => {
  return mutationOptions({
    ...options,
    mutationFn: () => authApi.signOut()
  })
}


export {verifyEmailQuery, signOutMutation}
