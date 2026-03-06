/** DTO для Category (консистентны с libs/dto) */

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
