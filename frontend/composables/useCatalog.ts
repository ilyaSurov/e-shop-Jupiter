export interface Product {
  id: string
  name: string
  price: number
  inStock: number
  description?: string | null
  mainImage?: string | null
  images?: string[]
  categoryId: string
  sku?: string | null
  brand?: string | null
  characteristics?: Record<string, unknown> | null
  createdAt?: string
  updatedAt?: string
}

export interface Category {
  id: string
  name: string
  slug: string
  parentId?: string | null
  description?: string | null
  image?: string | null
}

export interface ProductsQuery {
  priceFrom?: number
  priceTo?: number
  categoryId?: string
  brand?: string
  inStock?: boolean
}

export function useCatalog() {
  const config = useRuntimeConfig().public as { apiCatalogUrl: string }

  async function getProducts(query: ProductsQuery = {}): Promise<Product[]> {
    const params = new URLSearchParams()
    if (query.priceFrom != null) params.set('priceFrom', String(query.priceFrom))
    if (query.priceTo != null) params.set('priceTo', String(query.priceTo))
    if (query.categoryId) params.set('categoryId', query.categoryId)
    if (query.brand) params.set('brand', query.brand)
    if (query.inStock === true) params.set('inStock', 'true')
    const q = params.toString()
    const url = q ? `${config.apiCatalogUrl}/products?${q}` : `${config.apiCatalogUrl}/products`
    return await $fetch<Product[]>(url)
  }

  async function getNewProducts(): Promise<Product[]> {
    const params = new URLSearchParams()
    params.set('sort', 'createdAt:desc')
    params.set('take', '12')
    const url = `${config.apiCatalogUrl}/products?${params.toString()}`
    return await $fetch<Product[]>(url)
  }

  async function getDiscountedProducts(): Promise<Product[]> {
    const params = new URLSearchParams()
    params.set('discountOnly', 'true')
    params.set('take', '12')
    const url = `${config.apiCatalogUrl}/products?${params.toString()}`
    return await $fetch<Product[]>(url)
  }

  async function getProduct(id: string): Promise<Product | null> {
    try {
      return await $fetch<Product>(`${config.apiCatalogUrl}/products/${id}`)
    } catch {
      return null
    }
  }

  async function getCategories(): Promise<Category[]> {
    return await $fetch<Category[]>(`${config.apiCatalogUrl}/categories`)
  }

  return {
    getProducts,
    getProduct,
    getCategories,
    getNewProducts,
    getDiscountedProducts,
  }
}
