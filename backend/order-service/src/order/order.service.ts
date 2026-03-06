import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, OrderStatus } from '@prisma/client';

interface CreateOrderItemInput {
  productId: string;
  quantity: number;
}

interface CreateOrderInput {
  userId: string;
  items: CreateOrderItemInput[];
  currency?: string;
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
    status: OrderStatus;
    totalAmount: Prisma.Decimal;
    currency: string;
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
      createdAt: order.createdAt.toISOString(),
      updatedAt: order.updatedAt.toISOString(),
      items: order.items?.map((i) => this.toItemDTO(i)),
    };
  }

  async createOrder(input: CreateOrderInput) {
    if (!input.items?.length) {
      throw new BadRequestException('Order must contain at least one item');
    }

    // Загружаем товары, чтобы взять актуальные цены
    const productIds = Array.from(new Set(input.items.map((i) => i.productId)));
    const products = await this.prisma.product.findMany({
      where: { id: { in: productIds } },
    });
    if (products.length !== productIds.length) {
      throw new BadRequestException('One or more products not found');
    }
    const productMap = new Map(products.map((p) => [p.id, p]));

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

    const order = await this.prisma.order.create({
      data: {
        userId: input.userId,
        status: OrderStatus.CREATED,
        currency: input.currency ?? 'RUB',
        totalAmount,
        items: {
          create: itemsData,
        },
      },
      include: { items: true },
    });

    return this.toOrderDTO(order);
  }

  async getOrder(orderId: string) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { items: true },
    });
    if (!order) {
      throw new NotFoundException('Order not found');
    }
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

  async updateOrderStatus(orderId: string, status: OrderStatus) {
    const order = await this.prisma.order.update({
      where: { id: orderId },
      data: { status },
      include: { items: true },
    });
    return this.toOrderDTO(order);
  }
}
