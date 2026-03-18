import { defineStore } from 'pinia'
import { userApi } from '../api/http'

export interface AdminUserItem {
  id: string
  email: string
  role: string
  isBlocked: boolean
  createdAt: string
}

export interface UsersQuery {
  page?: number
  limit?: number
  search?: string
  role?: string
  isBlocked?: string
}

export interface PaginatedUsers {
  data: AdminUserItem[]
  total: number
  page: number
  limit: number
}

export const useUsersStore = defineStore('users', {
  state: () => ({
    items: [] as AdminUserItem[],
    total: 0,
    page: 1,
    limit: 20,
    loading: false,
    error: null as string | null,
  }),
  actions: {
    async fetchUsers(query: UsersQuery = {}) {
      this.loading = true
      this.error = null
      try {
        const params = new URLSearchParams()
        if (query.page) params.set('page', String(query.page))
        if (query.limit) params.set('limit', String(query.limit))
        if (query.search) params.set('search', query.search)
        if (query.role) params.set('role', query.role)
        if (query.isBlocked != null) params.set('isBlocked', query.isBlocked)
        const { data } = await userApi.get<PaginatedUsers>(`/api/admin/users?${params}`)
        this.items = data.data
        this.total = data.total
        this.page = data.page
        this.limit = data.limit
      } catch (e: unknown) {
        this.error = (e as Error).message
      } finally {
        this.loading = false
      }
    },
    async patchUser(id: string, dto: { role?: string; isBlocked?: boolean }): Promise<AdminUserItem> {
      const { data } = await userApi.patch<AdminUserItem>(`/api/admin/users/${id}`, dto)
      const idx = this.items.findIndex((u) => u.id === id)
      if (idx !== -1) this.items[idx] = data
      return data
    },
  },
})
