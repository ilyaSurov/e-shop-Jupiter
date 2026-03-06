/** Общие DTO для каталога (catalog-service, api) */

export interface CategoryDTO {
  id: string;
  name: string;
  slug: string;
  parentId?: string | null;
  description?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface CategoryCreateDTO {
  name: string;
  slug: string;
  parentId?: string | null;
  description?: string | null;
}

export interface CategoryUpdateDTO {
  name?: string;
  slug?: string;
  parentId?: string | null;
  description?: string | null;
}

export interface BrandDTO {
  id: string;
  name: string;
}

/** characteristics — произвольный объект, например { weight: 10.5, color: 'red', length: 60 } */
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
