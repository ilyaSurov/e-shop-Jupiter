import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { JwtAdminGuard } from '../auth/jwt-admin.guard';
import { ProductService } from './product.service';
import { ProductCreateDTO, ProductUpdateDTO } from './dto/product.dto';
import { Prisma } from '@prisma/client';

const VALID_ORDER_FIELDS = ['id', 'name', 'price', 'createdAt'] as const;
type OrderField = (typeof VALID_ORDER_FIELDS)[number];

@Controller('api/admin/products')
@UseGuards(JwtAdminGuard)
export class AdminProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  async findAll(
    @Query('page') page = '1',
    @Query('limit') limit = '20',
    @Query('search') search?: string,
    @Query('categoryId') categoryId?: string,
    @Query('brand') brand?: string,
    @Query('inStock') inStock?: string,
    @Query('priceFrom') priceFrom?: string,
    @Query('priceTo') priceTo?: string,
    @Query('orderBy') orderBy = 'createdAt',
    @Query('order') order = 'desc',
  ) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 20));
    const skip = (pageNum - 1) * limitNum;

    const safeOrderBy: OrderField = VALID_ORDER_FIELDS.includes(orderBy as OrderField)
      ? (orderBy as OrderField)
      : 'createdAt';
    const safeOrder: 'asc' | 'desc' = order === 'asc' ? 'asc' : 'desc';

    const where: Prisma.ProductWhereInput = {};
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { sku: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (categoryId) where.categoryId = categoryId;
    if (brand) where.brand = brand;
    if (inStock === 'true') where.inStock = { gt: 0 };
    if (inStock === 'false') where.inStock = 0;
    if (priceFrom != null || priceTo != null) {
      where.price = {
        ...(priceFrom != null && { gte: parseFloat(priceFrom) }),
        ...(priceTo != null && { lte: parseFloat(priceTo) }),
      };
    }

    const [products, total] = await Promise.all([
      this.productService.prisma.product.findMany({
        where,
        orderBy: { [safeOrderBy]: safeOrder },
        skip,
        take: limitNum,
        include: { category: { select: { id: true, name: true, slug: true } } },
      }),
      this.productService.prisma.product.count({ where }),
    ]);

    return {
      data: products.map((p) => ({
        id: p.id,
        name: p.name,
        price: Number(p.price),
        inStock: p.inStock,
        description: p.description,
        mainImage: p.mainImage,
        categoryId: p.categoryId,
        category: (p as typeof p & { category?: { id: string; name: string; slug: string } }).category,
        sku: p.sku,
        brand: p.brand,
        characteristics: p.characteristics,
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      })),
      total,
      page: pageNum,
      limit: limitNum,
    };
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productService.findOne(id);
  }

  @Post()
  create(@Body() dto: ProductCreateDTO) {
    return this.productService.create(dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: ProductUpdateDTO) {
    return this.productService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    await this.productService.remove(id);
  }
}
