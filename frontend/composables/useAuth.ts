export interface User {
  id: string
  email: string
  role: string
  fullName?: string | null
  phone?: string | null
  createdAt?: string
}

export interface Tokens {
  access: string
  refresh: string
}

const ACCESS_KEY = 'jupiter_access_token'
const REFRESH_KEY = 'jupiter_refresh_token'
const USER_KEY = 'jupiter_user'

export function useAuth() {
  const config = useRuntimeConfig().public as {
    apiUserUrl: string
  }
  const user = useState<User | null>('auth-user', () => null)
  const accessToken = useState<string | null>('auth-access', () => null)

  function getStoredAccess(): string | null {
    if (import.meta.client) {
      return localStorage.getItem(ACCESS_KEY)
    }
    return null
  }

  function getStoredRefresh(): string | null {
    if (import.meta.client) {
      return localStorage.getItem(REFRESH_KEY)
    }
    return null
  }

  function setTokens(tokens: Tokens) {
    if (import.meta.client) {
      localStorage.setItem(ACCESS_KEY, tokens.access)
      localStorage.setItem(REFRESH_KEY, tokens.refresh)
    }
    accessToken.value = tokens.access
  }

  function clearTokens() {
    if (import.meta.client) {
      localStorage.removeItem(ACCESS_KEY)
      localStorage.removeItem(REFRESH_KEY)
      localStorage.removeItem(USER_KEY)
    }
    accessToken.value = null
    user.value = null
  }

  function setUser(u: User | null) {
    user.value = u
    if (import.meta.client && u) {
      localStorage.setItem(USER_KEY, JSON.stringify(u))
    }
  }

  async function login(email: string, password: string): Promise<{ ok: boolean; error?: string }> {
    try {
      const res = await $fetch<Tokens>(`${config.apiUserUrl}/auth/login`, {
        method: 'POST',
        body: { email, password },
      })
      setTokens(res)
      await fetchUser()
      return { ok: true }
    } catch (e: any) {
      const msg = e?.data?.message || e?.message || 'Ошибка входа'
      return { ok: false, error: msg }
    }
  }

  async function register(email: string, password: string): Promise<{ ok: boolean; error?: string }> {
    try {
      await $fetch(`${config.apiUserUrl}/auth/register`, {
        method: 'POST',
        body: { email, password },
      })
      return await login(email, password)
    } catch (e: any) {
      const msg = e?.data?.message || e?.message || 'Ошибка регистрации'
      return { ok: false, error: msg }
    }
  }

  async function fetchUser(): Promise<User | null> {
    const token = accessToken.value || getStoredAccess()
    if (!token) {
      user.value = null
      return null
    }
    try {
      const u = await $fetch<User>(`${config.apiUserUrl}/auth/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setUser(u)
      return u
    } catch {
      clearTokens()
      return null
    }
  }

  async function refreshTokens(): Promise<boolean> {
    const refresh = getStoredRefresh()
    if (!refresh) return false
    try {
      const res = await $fetch<Tokens>(`${config.apiUserUrl}/auth/refresh`, {
        method: 'POST',
        body: { refresh },
      })
      setTokens(res)
      return true
    } catch {
      clearTokens()
      return false
    }
  }

  async function updateProfile(data: { fullName?: string; phone?: string }): Promise<{ ok: boolean; error?: string }> {
    const token = accessToken.value || getStoredAccess()
    if (!token) return { ok: false, error: 'Не авторизован' }
    try {
      const u = await $fetch<User>(`${config.apiUserUrl}/users/me`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      })
      setUser(u)
      return { ok: true }
    } catch (e: any) {
      return { ok: false, error: e?.data?.message || e?.message || 'Ошибка сохранения' }
    }
  }

  function logout() {
    clearTokens()
  }

  function initFromStorage() {
    if (import.meta.client) {
      const t = getStoredAccess()
      if (t) accessToken.value = t
      const u = localStorage.getItem(USER_KEY)
      if (u) try { user.value = JSON.parse(u) } catch { /* ignore */ }
    }
  }

  const isLoggedIn = computed(() => !!accessToken.value && !!user.value)

  return {
    user,
    accessToken,
    isLoggedIn,
    login,
    register,
    logout,
    fetchUser,
    refreshTokens,
    initFromStorage,
    getStoredAccess,
    clearTokens,
    updateProfile,
  }
}
