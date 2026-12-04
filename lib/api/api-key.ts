import { env } from "../env";
import { AuthType } from "../types";
import qs from "qs";

const AUTH_URL = env.NEXT_PUBLIC_AUTH_URL + "/api/auth";

type CreateApiKeyParam = {
  configId: string;
  name: string;
  expiresIn: number | null;
  prefix: string;
  remaining: number | null;
  metadata: Record<string, string>;
  refillAmount: number;
  refillInterval: number;
  rateLimitTimeWindow: number;
  rateLimitMax: number;
  rateLimitEnabled: boolean;
  permissions: {
    additionalProperty: string[];
  };
  userId: string;
  organizationId: string;
};

const createApiKey = async (
  param: Partial<CreateApiKeyParam>,
): Promise<AuthType.ApiKey | undefined> => {
  try {
    const res = await fetch(AUTH_URL + "/api-key/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(param),
    });

    return await res.json();
  } catch (err) {
    console.error(err);
    return;
  }
};

type ListApiKeyParam = {
  configId: string;
  organizationId: string;
  limit: number;
  offset: number;
  // sortBy?:
  sortDirection: "asc" | "desc";
};

type ListApiKeyReturn = {
  apiKeys: Omit<AuthType.ApiKey, "key">[];
  total: number;
  limit: number;
  offset: number;
};

const listApiKey = async (
  params?: Partial<ListApiKeyParam>,
): Promise<ListApiKeyReturn | undefined> => {
  try {
    const searchParams = qs.stringify(params, { addQueryPrefix: true });
    const res = await fetch(AUTH_URL + "/api-key/list" + searchParams, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    return await res.json();
  } catch (err) {
    console.error(err);
    return;
  }
};


const deleteApiKey= async (
  keyId: string
): Promise<{success: true, message: string} | undefined> => {
  try {
    const res = await fetch(AUTH_URL + "/api-key/delete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({keyId})
    });

    return await res.json();
  } catch (err) {
    console.error(err);
    return;
  }
};

export { createApiKey, listApiKey, deleteApiKey };
