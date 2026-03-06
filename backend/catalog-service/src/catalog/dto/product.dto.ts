/** DTO для Product (консистентны с libs/dto) */

export interface ProductDTO {
  id: string;
  name: string;
  price: number;
  inStock: number;
  description?: string | null;
  mainImage?: string | null;
  categoryId: string;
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
  categoryId: string;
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
  categoryId?: string;
  sku?: string | null;
  brand?: string | null;
  characteristics?: Record<string, unknown> | null;
}
