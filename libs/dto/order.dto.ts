/** Общие DTO для заказов (order-service, api) */

export type OrderStatus =
  | 'CREATED'
  | 'PAYMENT_PENDING'
  | 'PAID'
  | 'IN_PROGRESS'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED';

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
  status: OrderStatus;
  totalAmount: number;
  currency: string;
  items?: OrderItemDTO[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateOrderItemDTO {
  productId: string;
  quantity: number;
}

export interface CreateOrderDTO {
  /**
   * В реальном сценарии userId берётся из JWT / X-User-Id заголовка,
   * но для контракта допускается явная передача.
   */
  userId?: string;
  items: CreateOrderItemDTO[];
  currency?: string;
}
