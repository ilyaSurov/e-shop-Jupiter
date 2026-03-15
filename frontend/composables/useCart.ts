export interface CartItemLocal {
  productId: string
  quantity: number
  price: number
}

const CART_STORAGE_KEY = 'jupiter_cart'

function loadFromStorage(): CartItemLocal[] {
  if (import.meta.client) {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY)
      if (raw) {
        const data = JSON.parse(raw)
        return Array.isArray(data.items) ? data.items : []
      }
    } catch { /* ignore */ }
  }
  return []
}

function saveToStorage(items: CartItemLocal[]) {
  if (import.meta.client) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({ items, updatedAt: new Date().toISOString() }))
  }
}

export function useCart() {
  const config = useRuntimeConfig().public as { apiUserUrl: string }
  const { getStoredAccess, isLoggedIn } = useAuth()
  const items = useState<CartItemLocal[]>('cart-items', () => [])

  const totalQuantity = computed(() => items.value.reduce((s, i) => s + i.quantity, 0))
  const totalAmount = computed(() => items.value.reduce((s, i) => s + i.price * i.quantity, 0))

  function initFromStorage() {
    if (import.meta.client) {
      items.value = loadFromStorage()
    }
  }

  function addItem(productId: string, quantity: number, price: number) {
    const list = [...items.value]
    const idx = list.findIndex((i) => i.productId === productId)
    if (idx >= 0) {
      list[idx] = { ...list[idx], quantity: list[idx].quantity + quantity, price }
    } else {
      list.push({ productId, quantity, price })
    }
    items.value = list
    saveToStorage(list)
  }

  function setQuantity(productId: string, quantity: number) {
    if (quantity <= 0) {
      removeItem(productId)
      return
    }
    const list = items.value.map((i) =>
      i.productId === productId ? { ...i, quantity } : i
    )
    items.value = list
    saveToStorage(list)
  }

  function removeItem(productId: string) {
    items.value = items.value.filter((i) => i.productId !== productId)
    saveToStorage(items.value)
  }

  function clearCart() {
    items.value = []
    saveToStorage([])
  }

  /** Синхронизация localStorage → /api/cart после логина */
  async function syncToServer(): Promise<{ ok: boolean; error?: string }> {
    const token = getStoredAccess()
    if (!token || !items.value.length) return { ok: true }
    try {
      for (const it of items.value) {
        await $fetch(`${config.apiUserUrl}/cart`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          body: { productId: it.productId, quantity: it.quantity, price: it.price },
        })
      }
      return { ok: true }
    } catch (e: any) {
      return { ok: false, error: e?.message || 'Ошибка синхронизации корзины' }
    }
  }

  /** Загрузить корзину с сервера (после логина) и заменить локальную */
  async function loadFromServer(): Promise<void> {
    const token = getStoredAccess()
    if (!token) return
    try {
      const res = await $fetch<{ items: { productId: string; quantity: number; price: number }[] }>(
        `${config.apiUserUrl}/cart`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      const list = (res.items || []).map((i) => ({
        productId: i.productId,
        quantity: i.quantity,
        price: i.price,
      }))
      items.value = list
      saveToStorage(list)
    } catch { /* keep local */ }
  }

  return {
    items,
    totalQuantity,
    totalAmount,
    initFromStorage,
    addItem,
    setQuantity,
    removeItem,
    clearCart,
    syncToServer,
    loadFromServer,
  }
}
