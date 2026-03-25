export interface OrderItemDTO {
  id: string
  orderId: string
  productId: string
  quantity: number
  price: number
}

export interface OrderDTO {
  id: string
  userId: string
  status: string
  totalAmount: number
  currency: string
  address?: string | null
  customerName?: string | null
  customerPhone?: string | null
  items?: OrderItemDTO[]
  createdAt?: string
  updatedAt?: string
}

export function useOrders() {
  const config = useRuntimeConfig().public as { apiOrderUrl: string }
  const { getStoredAccess } = useAuth()

  function authHeaders(): Record<string, string> {
    const t = getStoredAccess()
    return t ? { Authorization: `Bearer ${t}` } : {}
  }

  async function createOrder(
    userId: string,
    items: { productId: string; quantity: number }[],
    currency = 'RUB',
    delivery?: { address: string; customerName: string; customerPhone: string }
  ): Promise<{ ok: boolean; order?: OrderDTO; error?: string }> {
    try {
      const order = await $fetch<OrderDTO>(`${config.apiOrderUrl}/orders`, {
        method: 'POST',
        body: {
          userId,
          items,
          currency,
          address: delivery?.address,
          customerName: delivery?.customerName,
          customerPhone: delivery?.customerPhone,
        },
        headers: authHeaders(),
      })
      return { ok: true, order }
    } catch (e: any) {
      const msg = e?.data?.message || e?.message || 'Ошибка создания заказа'
      return { ok: false, error: msg }
    }
  }

  async function getOrders(userId: string): Promise<OrderDTO[]> {
    try {
      return await $fetch<OrderDTO[]>(`${config.apiOrderUrl}/orders`, {
        query: { userId },
        headers: authHeaders(),
      })
    } catch {
      return []
    }
  }

  async function getOrder(id: string): Promise<OrderDTO | null> {
    try {
      return await $fetch<OrderDTO>(`${config.apiOrderUrl}/orders/${id}`, {
        headers: authHeaders(),
      })
    } catch {
      return null
    }
  }

  return {
    createOrder,
    getOrders,
    getOrder,
  }
}
