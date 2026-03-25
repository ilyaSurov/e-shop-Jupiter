import { defineStore } from 'pinia'
import axios from 'axios'

export interface AdminUser {
  id: string
  email: string
  role: string
}

interface AuthState {
  user: AdminUser | null
  accessToken: string | null
  initialized: boolean
}

const ACCESS_KEY = 'jupiter_admin_access'
const USER_KEY = 'jupiter_admin_user'

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    accessToken: null,
    initialized: false,
  }),
  getters: {
    isLoggedIn: (state) => !!state.accessToken && !!state.user,
    isAdmin: (state) => !!state.user && state.user.role === 'admin',
  },
  actions: {
    async restore() {
      if (typeof window === 'undefined') return
      const token = localStorage.getItem(ACCESS_KEY)
      const userRaw = localStorage.getItem(USER_KEY)
      this.accessToken = token
      if (userRaw) {
        try {
          this.user = JSON.parse(userRaw)
        } catch {
          this.user = null
        }
      }
      this.initialized = true
    },
    async login(email: string, password: string) {
      const res = await axios.post<{
        access: string
        refresh: string
      }>('http://26.84.166.84:3001/api/auth/login', { email, password })
      const access = res.data.access
      this.accessToken = access
      localStorage.setItem(ACCESS_KEY, access)
      // загрузим профиль
      const me = await axios.get<AdminUser>('http://26.84.166.84:3001/api/auth/profile', {
        headers: { Authorization: `Bearer ${access}` },
      })
      this.user = me.data
      localStorage.setItem(USER_KEY, JSON.stringify(this.user))
      this.initialized = true
    },
    logout() {
      this.accessToken = null
      this.user = null
      if (typeof window !== 'undefined') {
        localStorage.removeItem(ACCESS_KEY)
        localStorage.removeItem(USER_KEY)
      }
    },
    authHeader() {
      return this.accessToken ? { Authorization: `Bearer ${this.accessToken}` } : {}
    },
  },
})

