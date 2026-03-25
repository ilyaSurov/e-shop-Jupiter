import { defineStore } from 'pinia'
import { catalogApi } from '../api/http'

export interface Category {
  id: string
  name: string
  slug: string
  parentId: string | null
  description: string | null
  image: string | null
  createdAt: string
  updatedAt: string
  children?: Category[]
}

export const useCategoriesStore = defineStore('categories', {
  state: () => ({
    items: [] as Category[],
    loading: false,
    error: null as string | null,
  }),
  getters: {
    tree: (state): Category[] => {
      const map = new Map<string, Category>()
      state.items.forEach((c) => map.set(c.id, { ...c, children: [] }))
      const roots: Category[] = []
      map.forEach((c) => {
        if (c.parentId) {
          const parent = map.get(c.parentId)
          if (parent) parent.children!.push(c)
        } else {
          roots.push(c)
        }
      })
      return roots
    },
  },
  actions: {
    async fetchCategories(params?: { search?: string; type?: string }) {
      this.loading = true
      this.error = null
      try {
        const query = new URLSearchParams()
        if (params?.search) query.set('search', params.search)
        if (params?.type) query.set('type', params.type)
        const { data } = await catalogApi.get<Category[]>(`/api/admin/categories?${query}`)
        this.items = data
      } catch (e: unknown) {
        this.error = (e as Error).message
      } finally {
        this.loading = false
      }
    },
    async createCategory(dto: { name: string; slug: string; parentId?: string | null; description?: string }) {
      const { data } = await catalogApi.post<Category>('/api/admin/categories', dto)
      this.items.push(data)
      return data
    },
    async updateCategory(id: string, dto: Partial<{ name: string; slug: string; parentId: string | null; description: string }>) {
      const { data } = await catalogApi.patch<Category>(`/api/admin/categories/${id}`, dto)
      const idx = this.items.findIndex((c) => c.id === id)
      if (idx !== -1) this.items[idx] = data
      return data
    },
    async deleteCategory(id: string) {
      await catalogApi.delete(`/api/admin/categories/${id}`)
      this.items = this.items.filter((c) => c.id !== id)
    },
    async uploadImage(file: File): Promise<string> {
      const form = new FormData()
      form.append('file', file)
      const { data } = await catalogApi.post<{ url: string }>('/api/admin/upload', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      return data.url
    },
  },
})
