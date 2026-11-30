import { authApi } from "@/lib/api";
import { queryOptions, UseQueryOptions } from "@tanstack/react-query";

const verifyEmailQuery = (token: string, options?: Partial<UseQueryOptions<Awaited<ReturnType<typeof authApi.verifyEmail>>>>) => {
  return queryOptions({
    ...options,
    queryKey: ['auth-verify-email'],
    queryFn: () => authApi.verifyEmail(token),
  })
}

export {verifyEmailQuery}
