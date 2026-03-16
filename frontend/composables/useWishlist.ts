import type { Product } from './useCatalog'

export interface WishlistItemDTO {
  id: string
  productId: string
  product?: Product
}

export function useWishlist() {
  const config = useRuntimeConfig().public as { apiUserUrl: string }
  const { getStoredAccess } = useAuth()

  const items = useState<WishlistItemDTO[]>('wishlist-items', () => [])

  const count = computed(() => items.value.length)

  function authHeaders(): Record<string, string> {
    const t = getStoredAccess()
    return t ? { Authorization: `Bearer ${t}` } : {}
  }

  async function loadWishlist(): Promise<void> {
    try {
      const res = await $fetch<WishlistItemDTO[]>(`${config.apiUserUrl}/wishlist`, {
        headers: authHeaders(),
      })
      items.value = res
    } catch {
      items.value = []
    }
  }

  async function addToWishlist(productId: string): Promise<void> {
    await $fetch<WishlistItemDTO>(`${config.apiUserUrl}/wishlist`, {
      method: 'POST',
      headers: authHeaders(),
      body: { productId },
    })
    await loadWishlist()
  }

  async function removeFromWishlist(itemId: string): Promise<void> {
    await $fetch(`${config.apiUserUrl}/wishlist/${itemId}`, {
      method: 'DELETE',
      headers: authHeaders(),
    })
    await loadWishlist()
  }

  return {
    items,
    count,
    loadWishlist,
    addToWishlist,
    removeFromWishlist,
  }
}

