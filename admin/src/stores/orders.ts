import { defineStore } from 'pinia'
import { orderApi } from '../api/http'

export interface OrderItem {
  id: string
  orderId: string
  productId: string
  quantity: number
  price: number
}

export interface Order {
  id: string
  userId: string
  status: string
  totalAmount: number
  currency: string
  address?: string | null
  customerName?: string | null
  customerPhone?: string | null
  createdAt: string
  updatedAt: string
  items?: OrderItem[]
}

export interface OrdersQuery {
  page?: number
  limit?: number
  status?: string
  userId?: string
  startDate?: string
  endDate?: string
  orderBy?: string
  order?: string
}

export interface PaginatedOrders {
  data: Order[]
  total: number
  page: number
  limit: number
}

export const STATUS_TRANSITIONS: Record<string, string[]> = {
  CREATED: ['PAYMENT_PENDING', 'CANCELLED'],
  PAYMENT_PENDING: ['PAID', 'CANCELLED'],
  PAID: ['IN_PROGRESS', 'CANCELLED'],
  IN_PROGRESS: ['SHIPPED', 'CANCELLED'],
  SHIPPED: ['DELIVERED'],
  DELIVERED: [],
  CANCELLED: [],
}

export const useOrdersStore = defineStore('orders', {
  state: () => ({
    items: [] as Order[],
    total: 0,
    page: 1,
    limit: 20,
    loading: false,
    error: null as string | null,
  }),
  actions: {
    async fetchOrders(query: OrdersQuery = {}) {
      this.loading = true
      this.error = null
      try {
        const params = new URLSearchParams()
        if (query.page) params.set('page', String(query.page))
        if (query.limit) params.set('limit', String(query.limit))
        if (query.status) params.set('status', query.status)
        if (query.userId) params.set('userId', query.userId)
        if (query.startDate) params.set('startDate', query.startDate)
        if (query.endDate) params.set('endDate', query.endDate)
        if (query.orderBy) params.set('orderBy', query.orderBy)
        if (query.order) params.set('order', query.order)
        const { data } = await orderApi.get<PaginatedOrders>(`/api/admin/orders?${params}`)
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
    async fetchOrder(id: string): Promise<Order> {
      const { data } = await orderApi.get<Order>(`/api/admin/orders/${id}`)
      return data
    },
    async updateStatus(id: string, status: string): Promise<Order> {
      const { data } = await orderApi.patch<Order>(`/api/admin/orders/${id}`, { status })
      const idx = this.items.findIndex((o) => o.id === id)
      if (idx !== -1) this.items[idx] = data
      return data
    },
  },
})
