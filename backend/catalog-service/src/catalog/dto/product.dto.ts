/** Заглушки DTO для Product, Category, Brand (консистентны с libs/dto) */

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

export interface CategoryDTO {
  id: string;
  name: string;
  slug: string;
}

export interface BrandDTO {
  id: string;
  name: string;
}
