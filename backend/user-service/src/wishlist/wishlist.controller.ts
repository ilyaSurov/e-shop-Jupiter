import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { JwtPayload } from '../auth/auth.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { WishlistService } from './wishlist.service';
import { AddWishlistItemDto } from './dto/add-wishlist-item.dto';

export interface RequestWithUser extends Request {
  user: JwtPayload;
}

@Controller('api/wishlist')
@UseGuards(JwtAuthGuard)
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @Get()
  getWishlist(@Req() req: RequestWithUser) {
    return this.wishlistService.getWishlist(req.user.sub);
  }

  @Post()
  addItem(@Req() req: RequestWithUser, @Body() dto: AddWishlistItemDto) {
    return this.wishlistService.addItem(req.user.sub, dto.productId);
  }

  @Delete(':itemId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async removeItem(@Req() req: RequestWithUser, @Param('itemId') itemId: string) {
    await this.wishlistService.removeItem(req.user.sub, itemId);
  }
}
