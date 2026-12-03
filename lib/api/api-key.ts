import { env } from "../env";
import { AuthType } from "../types";

const AUTH_URL = env.NEXT_PUBLIC_AUTH_URL + "/api/auth";


type CreateApiKeyParam=  {
  configId: string
  name: string
  expiresIn: number | null
  prefix: string
  remaining: number | null
  metadata: Record<string, string>
  refillAmount: number
  refillInterval: number
  rateLimitTimeWindow: number
  rateLimitMax: number
  rateLimitEnabled: boolean
  permissions: {
    additionalProperty: string[]
  }
  userId: string
  organizationId: string
}

const createApiKey = async (param: Partial<CreateApiKeyParam>): Promise<AuthType.ApiKey | undefined> => {
  try {
    const res = await fetch(AUTH_URL + '/api-key/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: "include",
      body: JSON.stringify(param)
    })

    return await res.json();
  } catch (err) {
    console.error(err)
    return;
  }
}

export {createApiKey}
