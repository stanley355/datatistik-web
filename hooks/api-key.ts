import { apiKey } from "@/lib/api";
import {
  MutationOptions,
  mutationOptions,
  queryOptions,
  UseQueryOptions,
} from "@tanstack/react-query";

const createApiKeyMutation = (
  params: Parameters<typeof apiKey.createApiKey>[0],
  options?: Partial<
    MutationOptions<Awaited<ReturnType<typeof apiKey.createApiKey>>>
  >,
) => {
  return mutationOptions({
    ...options,
    mutationFn: () => apiKey.createApiKey(params),
  });
};

const listApiKeyQuery = (
  params: Parameters<(typeof apiKey.listApiKey)>[0],
  options?: Partial<
    UseQueryOptions<Awaited<ReturnType<typeof apiKey.listApiKey>>>
  >,
) => {
  return queryOptions({
    ...options,
    queryKey: ["list-api-key"],
    queryFn: () => apiKey.listApiKey(params),
  });
};

export { createApiKeyMutation, listApiKeyQuery };
