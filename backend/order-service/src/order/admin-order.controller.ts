import {
  Controller,
  Get,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAdminGuard } from '../auth/jwt-admin.guard';
import { OrderService } from './order.service';

interface UpdateOrderStatusDto {
  status: string;
}

@Controller('api/admin/orders')
@UseGuards(JwtAdminGuard)
export class AdminOrderController {
  constructor(private readonly orderService: OrderService) {}

  @Get()
  findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('status') status?: string,
    @Query('userId') userId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('orderBy') orderBy?: string,
    @Query('order') order?: string,
  ) {
    return this.orderService.findAllAdmin({
      page: page ? parseInt(page, 10) : 1,
      limit: limit ? parseInt(limit, 10) : 20,
      status,
      userId,
      startDate,
      endDate,
      orderBy,
      order,
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.orderService.getOrder(id);
  }

  @Patch(':id')
  updateStatus(@Param('id') id: string, @Body() dto: UpdateOrderStatusDto) {
    return this.orderService.updateOrderStatusAdmin(id, dto.status);
  }
}
