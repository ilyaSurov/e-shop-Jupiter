import type { Product } from './useCatalog'

export type GuestWishlistItem = {
  productId: string
  productData?: Product
}

export interface WishlistItemDTO {
  id: string
  productId: string
  product?: Product
}

export interface WishlistResponse {
  items: WishlistItemDTO[]
}

const GUEST_KEY = 'jl:guest:wishlist'

function loadGuest(): GuestWishlistItem[] {
  if (!import.meta.client) return []
  try {
    const raw = localStorage.getItem(GUEST_KEY) || '[]'
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveGuest(items: GuestWishlistItem[]) {
  if (!import.meta.client) return
  localStorage.setItem(GUEST_KEY, JSON.stringify(items))
}

export function useWishlist() {
  const config = useRuntimeConfig().public as { apiUserUrl: string }
  const { getStoredAccess, isLoggedIn, clearTokens } = useAuth()

  const apiItems = useState<WishlistItemDTO[]>('wishlist-api-items', () => [])
  const guestItems = useState<GuestWishlistItem[]>('wishlist-guest-items', () => [])
  const syncing = useState<boolean>('wishlist-syncing', () => false)

  const count = computed(() => (isLoggedIn.value ? apiItems.value.length : guestItems.value.length))

  function authHeaders(): Record<string, string> {
    const t = getStoredAccess()
    return t ? { Authorization: `Bearer ${t}` } : {}
  }

  function initGuestFromStorage() {
    guestItems.value = loadGuest()
  }

  function isInGuest(productId: string) {
    return guestItems.value.some((x) => x.productId === productId)
  }

  function isInWishlist(productId: string): boolean {
    if (isLoggedIn.value) {
      return apiItems.value.some((x) => x.productId === productId)
    }
    return guestItems.value.some((x) => x.productId === productId)
  }

  function addGuestItem(item: GuestWishlistItem) {
    if (isInGuest(item.productId)) return
    const next = [...guestItems.value, item]
    guestItems.value = next
    saveGuest(next)
  }

  function removeGuestItem(productId: string) {
    const next = guestItems.value.filter((x) => x.productId !== productId)
    guestItems.value = next
    saveGuest(next)
  }

  function toggleGuest(item: GuestWishlistItem) {
    if (isInGuest(item.productId)) removeGuestItem(item.productId)
    else addGuestItem(item)
  }

  async function loadWishlist(): Promise<void> {
    if (!import.meta.client) return
    initGuestFromStorage()
    if (!isLoggedIn.value) return
    try {
      const res = await $fetch<WishlistResponse | WishlistItemDTO[]>(`${config.apiUserUrl}/wishlist`, {
        headers: authHeaders(),
      })
      // Backend returns { items: [...] }, but guard against plain array too
      if (Array.isArray(res)) {
        apiItems.value = res
      } else {
        apiItems.value = Array.isArray((res as WishlistResponse).items)
          ? (res as WishlistResponse).items
          : []
      }
    } catch (e: unknown) {
      const err = e as { status?: number; statusCode?: number }
      if (err?.status === 401 || err?.statusCode === 401) clearTokens()
      apiItems.value = []
    }
  }

  async function syncGuestToBackend(): Promise<void> {
    if (!import.meta.client) return
    if (!isLoggedIn.value) return
    if (syncing.value) return
    const items = Array.isArray(guestItems.value) ? guestItems.value : []
    if (!items.length) return
    syncing.value = true
    try {
      await Promise.allSettled(
        items.map((it) =>
          $fetch(`${config.apiUserUrl}/wishlist`, {
            method: 'POST',
            headers: authHeaders(),
            body: { productId: it.productId },
          }),
        ),
      )
      guestItems.value = []
      saveGuest([])
      await loadWishlist()
    } finally {
      syncing.value = false
    }
  }

  watch(
    () => isLoggedIn.value,
    async (v) => {
      if (v) await syncGuestToBackend()
    },
  )

  async function addToWishlist(product: Product): Promise<void> {
    if (!isLoggedIn.value) {
      toggleGuest({ productId: product.id, productData: product })
      return
    }
    // toggle: если уже в списке — удаляем
    const items = Array.isArray(apiItems.value) ? apiItems.value : []
    const existing = items.find((x) => x.productId === product.id)
    if (existing) {
      await removeFromWishlist(existing.id)
      return
    }
    try {
      await $fetch<WishlistItemDTO>(`${config.apiUserUrl}/wishlist`, {
        method: 'POST',
        headers: authHeaders(),
        body: { productId: product.id },
      })
      await loadWishlist()
    } catch (e: unknown) {
      const err = e as { status?: number; statusCode?: number }
      if (err?.status === 401 || err?.statusCode === 401) {
        // токен протух — сбрасываем и работаем как гость
        clearTokens()
        toggleGuest({ productId: product.id, productData: product })
      }
    }
  }

  async function removeFromWishlist(productIdOrItemId: string): Promise<void> {
    if (!isLoggedIn.value) {
      removeGuestItem(productIdOrItemId)
      return
    }
    try {
      await $fetch(`${config.apiUserUrl}/wishlist/${productIdOrItemId}`, {
        method: 'DELETE',
        headers: authHeaders(),
      })
      await loadWishlist()
    } catch (e: unknown) {
      const err = e as { status?: number; statusCode?: number }
      if (err?.status === 401 || err?.statusCode === 401) clearTokens()
    }
  }

  return {
    apiItems,
    guestItems,
    count,
    isInWishlist,
    loadWishlist,
    addToWishlist,
    removeFromWishlist,
    initGuestFromStorage,
    syncGuestToBackend,
  }
}
