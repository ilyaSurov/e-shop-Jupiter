import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderStatus } from '@prisma/client';

interface CreateOrderDto {
  userId?: string;
  items: { productId: string; quantity: number }[];
  currency?: string;
}

interface UpdateOrderStatusDto {
  status: OrderStatus;
}

@Controller('api/orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  createOrder(@Body() dto: CreateOrderDto) {
    if (!dto.userId) {
      // На этом этапе userId передаётся явно; позже может браться из JWT / gateway.
      throw new BadRequestException('userId is required');
    }
    return this.orderService.createOrder({
      userId: dto.userId,
      items: dto.items,
      currency: dto.currency,
    });
  }

  @Get()
  getUserOrders(@Query('userId') userId?: string) {
    if (!userId) {
      throw new BadRequestException('userId query param is required');
    }
    return this.orderService.getOrdersByUserId(userId);
  }

  @Get(':id')
  getOrder(@Param('id') id: string) {
    return this.orderService.getOrder(id);
  }

  @Patch(':id')
  updateStatus(@Param('id') id: string, @Body() dto: UpdateOrderStatusDto) {
    return this.orderService.updateOrderStatus(id, dto.status);
  }
}
