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
  const { getStoredAccess, isLoggedIn } = useAuth()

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
      const res = await $fetch<WishlistItemDTO[]>(`${config.apiUserUrl}/wishlist`, {
        headers: authHeaders(),
      })
      apiItems.value = res
    } catch {
      apiItems.value = []
    }
  }

  async function syncGuestToBackend(): Promise<void> {
    if (!import.meta.client) return
    if (!isLoggedIn.value) return
    if (syncing.value) return
    if (!guestItems.value.length) return
    syncing.value = true
    try {
      for (const it of guestItems.value) {
        await $fetch(`${config.apiUserUrl}/wishlist`, {
          method: 'POST',
          headers: authHeaders(),
          body: { productId: it.productId },
        })
      }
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
    await $fetch<WishlistItemDTO>(`${config.apiUserUrl}/wishlist`, {
      method: 'POST',
      headers: authHeaders(),
      body: { productId: product.id },
    })
    await loadWishlist()
  }

  async function removeFromWishlist(productIdOrItemId: string): Promise<void> {
    if (!isLoggedIn.value) {
      removeGuestItem(productIdOrItemId)
      return
    }
    await $fetch(`${config.apiUserUrl}/wishlist/${productIdOrItemId}`, {
      method: 'DELETE',
      headers: authHeaders(),
    })
    await loadWishlist()
  }

  return {
    apiItems,
    guestItems,
    count,
    loadWishlist,
    addToWishlist,
    removeFromWishlist,
    initGuestFromStorage,
    syncGuestToBackend,
  }
}

