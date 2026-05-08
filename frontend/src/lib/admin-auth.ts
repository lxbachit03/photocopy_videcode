export const ADMIN_ACCESS_TOKEN_KEY = 'photocopy_admin_access_token'

type LoginResponse =
  | false
  | {
      accessToken: string
    }

type LoginCredentials = {
  email: string
  password: string
}

const defaultApiBaseUrl = '/api'

export function getAdminAccessToken() {
  if (typeof window === 'undefined') {
    return null
  }

  return window.localStorage.getItem(ADMIN_ACCESS_TOKEN_KEY)
}

export function setAdminAccessToken(accessToken: string) {
  window.localStorage.setItem(ADMIN_ACCESS_TOKEN_KEY, accessToken)
}

export function clearAdminAccessToken() {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.removeItem(ADMIN_ACCESS_TOKEN_KEY)
}

export async function loginAdmin(credentials: LoginCredentials) {
  const response = await fetch(`${getApiBaseUrl()}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify(credentials),
  })

  if (!response.ok) {
    throw new Error('Login request failed')
  }

  const loginResponse = (await response.json()) as LoginResponse

  if (loginResponse === false) {
    clearAdminAccessToken()
    return false
  }

  if (typeof loginResponse.accessToken !== 'string' || loginResponse.accessToken.length === 0) {
    throw new Error('Invalid login response')
  }

  setAdminAccessToken(loginResponse.accessToken)
  return true
}

function getApiBaseUrl() {
  return import.meta.env.VITE_API_BASE_URL || defaultApiBaseUrl
}
