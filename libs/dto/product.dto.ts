/** Общие DTO для каталога (catalog-service, api) */

export interface CategoryDTO {
  id: string;
  name: string;
  slug: string;
}

export interface BrandDTO {
  id: string;
  name: string;
}

export interface ProductDTO {
  id: string;
  name: string;
  price: number;
  inStock: number;
  description?: string;
  mainImage?: string;
  categoryId: string;
  sku?: string;
  brand?: string;
}
