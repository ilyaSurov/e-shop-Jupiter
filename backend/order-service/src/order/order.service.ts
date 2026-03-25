import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

const STATUS_TRANSITIONS: Record<string, string[]> = {
  CREATED: ['PAYMENT_PENDING', 'CANCELLED'],
  PAYMENT_PENDING: ['PAID', 'CANCELLED'],
  PAID: ['IN_PROGRESS', 'CANCELLED'],
  IN_PROGRESS: ['SHIPPED', 'CANCELLED'],
  SHIPPED: ['DELIVERED'],
  DELIVERED: [],
  CANCELLED: [],
};

interface CreateOrderItemInput {
  productId: string;
  quantity: number;
}

interface CreateOrderInput {
  userId: string;
  items: CreateOrderItemInput[];
  currency?: string;
  address?: string;
  customerName?: string;
  customerPhone?: string;
}

@Injectable()
export class OrderService {
  constructor(private readonly prisma: PrismaService) {}

  private toItemDTO(item: {
    id: string;
    orderId: string;
    productId: string;
    quantity: number;
    price: Prisma.Decimal;
  }) {
    return {
      id: item.id,
      orderId: item.orderId,
      productId: item.productId,
      quantity: item.quantity,
      price: Number(item.price),
    };
  }

  private toOrderDTO(order: {
    id: string;
    userId: string;
    status: string;
    totalAmount: Prisma.Decimal;
    currency: string;
    address?: string | null;
    customerName?: string | null;
    customerPhone?: string | null;
    createdAt: Date;
    updatedAt: Date;
    items?: {
      id: string;
      orderId: string;
      productId: string;
      quantity: number;
      price: Prisma.Decimal;
    }[];
  }) {
    return {
      id: order.id,
      userId: order.userId,
      status: order.status,
      totalAmount: Number(order.totalAmount),
      currency: order.currency,
      address: order.address ?? null,
      customerName: order.customerName ?? null,
      customerPhone: order.customerPhone ?? null,
      createdAt: order.createdAt.toISOString(),
      updatedAt: order.updatedAt.toISOString(),
      items: order.items?.map((i) => this.toItemDTO(i)),
    };
  }

  async createOrder(input: CreateOrderInput) {
    if (!input.items?.length) {
      throw new BadRequestException('Order must contain at least one item');
    }

    const productIds = Array.from(new Set(input.items.map((i) => i.productId)));
    const products = await this.prisma.product.findMany({
      where: { id: { in: productIds } },
    });
    if (products.length !== productIds.length) {
      throw new BadRequestException('One or more products not found');
    }
    const productMap = new Map(products.map((p) => [p.id, p]));

    // Проверяем наличие на складе
    for (const item of input.items) {
      const product = productMap.get(item.productId)!;
      if (product.inStock < item.quantity) {
        throw new BadRequestException(
          `Недостаточно товара "${product.name}" на складе. В наличии: ${product.inStock} шт.`,
        );
      }
    }

    const itemsData = input.items.map((item) => {
      const product = productMap.get(item.productId)!;
      return {
        productId: item.productId,
        quantity: item.quantity,
        price: product.price,
      };
    });

    const totalAmount = itemsData.reduce(
      (sum, item) => sum + Number(item.price) * item.quantity,
      0,
    );

    // Создаём заказ и списываем остатки в одной транзакции
    const order = await this.prisma.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          userId: input.userId,
          status: 'CREATED',
          currency: input.currency ?? 'RUB',
          totalAmount,
          address: input.address ?? null,
          customerName: input.customerName ?? null,
          customerPhone: input.customerPhone ?? null,
          items: { create: itemsData },
        },
        include: { items: true },
      });

      // Списываем остатки
      for (const item of input.items) {
        await tx.product.update({
          where: { id: item.productId },
          data: { inStock: { decrement: item.quantity } },
        });
      }

      return created;
    });

    return this.toOrderDTO(order);
  }

  async getOrder(orderId: string) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { items: true },
    });
    if (!order) throw new NotFoundException('Order not found');
    return this.toOrderDTO(order);
  }

  async getOrdersByUserId(userId: string) {
    const orders = await this.prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: { items: true },
    });
    return orders.map((o) => this.toOrderDTO(o));
  }

  async updateOrderStatus(orderId: string, status: string) {
    const order = await this.prisma.order.update({
      where: { id: orderId },
      data: { status },
      include: { items: true },
    });
    return this.toOrderDTO(order);
  }

  async findAllAdmin(query: {
    page?: number;
    limit?: number;
    status?: string;
    userId?: string;
    startDate?: string;
    endDate?: string;
    orderBy?: string;
    order?: string;
  }) {
    const page = Math.max(1, query.page ?? 1);
    const limit = Math.min(100, Math.max(1, query.limit ?? 20));
    const skip = (page - 1) * limit;

    const where: Prisma.OrderWhereInput = {};
    if (query.status) where.status = query.status;
    if (query.userId) where.userId = query.userId;
    if (query.startDate || query.endDate) {
      where.createdAt = {
        ...(query.startDate && { gte: new Date(query.startDate) }),
        ...(query.endDate && { lte: new Date(query.endDate) }),
      };
    }

    const safeOrderBy =
      query.orderBy === 'totalAmount' ? 'totalAmount' : 'createdAt';
    const safeOrder: 'asc' | 'desc' = query.order === 'asc' ? 'asc' : 'desc';

    const [orders, total] = await Promise.all([
      this.prisma.order.findMany({
        where,
        orderBy: { [safeOrderBy]: safeOrder },
        skip,
        take: limit,
        include: { items: true },
      }),
      this.prisma.order.count({ where }),
    ]);

    return { data: orders.map((o) => this.toOrderDTO(o)), total, page, limit };
  }

  async updateOrderStatusAdmin(orderId: string, newStatus: string) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { items: true },
    });
    if (!order) throw new NotFoundException('Заказ не найден');

    const allowed = STATUS_TRANSITIONS[order.status] ?? [];
    if (!allowed.includes(newStatus)) {
      throw new BadRequestException(
        `Недопустимый переход статуса: ${order.status} → ${newStatus}. Допустимые: ${allowed.join(', ') || 'нет'}`,
      );
    }

    console.log(`[AdminAudit] Order ${orderId}: ${order.status} → ${newStatus}`);

    const updated = await this.prisma.order.update({
      where: { id: orderId },
      data: { status: newStatus },
      include: { items: true },
    });
    return this.toOrderDTO(updated);
  }
}
