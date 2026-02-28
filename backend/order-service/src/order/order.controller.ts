import { Controller } from '@nestjs/common';
import { OrderService } from './order.service';

@Controller('api/orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}
  // TODO: POST create, GET list, GET :id
}
