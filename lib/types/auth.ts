
type User = {
  id: string
  email: string
  name: string
  image: string
  emailVerified: boolean
  createdAt: string
  updatedAt: string
}


type ApiKey = {
  id: string
  createdAt: string
  updatedAt: string
  name: string
  prefix: string
  start: string
  key: string
  enabled: boolean
  expiresAt: string
  referenceId: string
  lastRefillAt: string
  lastRequest: string
  metadata: {additionalProperty: string}
  rateLimitMax: number
  rateLimitTimeWindow: number
  remaining: number
  refillAmount: number
  refillInterval: number
  rateLimitEnabled: boolean
  requestCount: number
  permissions: {additionalProperty: string[]}
}


export type { User, ApiKey }
