/** DTO корзины (user-service, API) */

import type { ProductDTO } from './product.dto';

export interface CartItemDTO {
  id: string;
  productId: string;
  quantity: number;
  price: number;
  productData?: ProductDTO;
}

export interface CartDTO {
  items: CartItemDTO[];
  totalAmount: number;
  totalQuantity: number;
}

export interface AddCartItemDTO {
  productId: string;
  quantity: number;
  price: number;
}

export interface UpdateCartItemDTO {
  quantity: number;
}
