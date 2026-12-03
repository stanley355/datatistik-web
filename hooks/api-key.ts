
import { apiKey } from "@/lib/api";
import { MutationOptions, mutationOptions } from "@tanstack/react-query";

const createApiKeyMutation = (params: Parameters<typeof apiKey.createApiKey>[0], options?: Partial<MutationOptions<Awaited<ReturnType<typeof apiKey.createApiKey>>>>) => {
  return mutationOptions({
    ...options,
    mutationFn: () => apiKey.createApiKey(params),
  })
}

export {createApiKeyMutation}
