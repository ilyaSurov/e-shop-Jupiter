import { defineStore } from 'pinia'
import { catalogApi } from '../api/http'

export interface Product {
  id: string
  name: string
  price: number
  inStock: number
  description: string | null
  mainImage: string | null
  images: string[]
  categoryId: string | null
  category?: { id: string; name: string; slug: string } | null
  sku: string | null
  brand: string | null
  characteristics: Record<string, unknown> | null
  createdAt: string
  updatedAt: string
}

export interface ProductsQuery {
  page?: number
  limit?: number
  search?: string
  categoryId?: string
  brand?: string
  inStock?: string
  priceFrom?: string
  priceTo?: string
  orderBy?: string
  order?: string
}

export interface PaginatedProducts {
  data: Product[]
  total: number
  page: number
  limit: number
}

export const useProductsStore = defineStore('products', {
  state: () => ({
    items: [] as Product[],
    total: 0,
    page: 1,
    limit: 20,
    loading: false,
    error: null as string | null,
  }),
  actions: {
    async fetchProducts(query: ProductsQuery = {}) {
      this.loading = true
      this.error = null
      try {
        const params = new URLSearchParams()
        if (query.page) params.set('page', String(query.page))
        if (query.limit) params.set('limit', String(query.limit))
        if (query.search) params.set('search', query.search)
        if (query.categoryId) params.set('categoryId', query.categoryId)
        if (query.brand) params.set('brand', query.brand)
        if (query.inStock) params.set('inStock', query.inStock)
        if (query.priceFrom) params.set('priceFrom', query.priceFrom)
        if (query.priceTo) params.set('priceTo', query.priceTo)
        if (query.orderBy) params.set('orderBy', query.orderBy)
        if (query.order) params.set('order', query.order)
        const { data } = await catalogApi.get<PaginatedProducts>(`/api/admin/products?${params}`)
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
    async createProduct(dto: Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'category'>) {
      const { data } = await catalogApi.post<Product>('/api/admin/products', dto)
      return data
    },
    async updateProduct(id: string, dto: Partial<Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'category'>>) {
      const { data } = await catalogApi.patch<Product>(`/api/admin/products/${id}`, dto)
      return data
    },
    async deleteProduct(id: string) {
      await catalogApi.delete(`/api/admin/products/${id}`)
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
