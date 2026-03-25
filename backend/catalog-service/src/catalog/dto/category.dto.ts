export interface CategoryDTO {
  id: string;
  name: string;
  slug: string;
  parentId?: string | null;
  description?: string | null;
  image?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface CategoryCreateDTO {
  name: string;
  slug: string;
  parentId?: string | null;
  description?: string | null;
  image?: string | null;
}

export interface CategoryUpdateDTO {
  name?: string;
  slug?: string;
  parentId?: string | null;
  description?: string | null;
  image?: string | null;
}
