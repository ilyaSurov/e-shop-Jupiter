/** DTO избранного (user-service, API) */

import type { ProductDTO } from './product.dto';

export interface WishlistItemDTO {
  id: string;
  productId: string;
  productData?: ProductDTO;
}

export interface WishlistDTO {
  items: WishlistItemDTO[];
}

export interface AddWishlistItemDTO {
  productId: string;
}
