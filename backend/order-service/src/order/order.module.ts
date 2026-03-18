import { Module } from '@nestjs/common';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { AdminOrderController } from './admin-order.controller';
import { JwtAdminGuard } from '../auth/jwt-admin.guard';

@Module({
  controllers: [OrderController, AdminOrderController],
  providers: [OrderService, JwtAdminGuard],
})
export class OrderModule {}
