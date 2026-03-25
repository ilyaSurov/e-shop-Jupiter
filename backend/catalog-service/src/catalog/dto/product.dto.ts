export interface ProductDTO {
  id: string;
  name: string;
  price: number;
  inStock: number;
  description?: string | null;
  mainImage?: string | null;
  images: string[];
  categoryId: string | null;
  sku?: string | null;
  brand?: string | null;
  characteristics?: Record<string, unknown> | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductCreateDTO {
  name: string;
  price: number;
  inStock?: number;
  description?: string | null;
  mainImage?: string | null;
  images?: string[];
  categoryId?: string | null;
  sku?: string | null;
  brand?: string | null;
  characteristics?: Record<string, unknown> | null;
}

export interface ProductUpdateDTO {
  name?: string;
  price?: number;
  inStock?: number;
  description?: string | null;
  mainImage?: string | null;
  images?: string[];
  categoryId?: string | null;
  sku?: string | null;
  brand?: string | null;
  characteristics?: Record<string, unknown> | null;
}
