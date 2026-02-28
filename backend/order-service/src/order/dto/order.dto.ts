/** Заглушки DTO для Order, OrderItem (консистентны с libs/dto) */

export interface OrderItemDTO {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  price: number;
}

export interface OrderDTO {
  id: string;
  userId: string;
  status: string;
  totalAmount: number;
  createdAt?: string;
  updatedAt?: string;
}
