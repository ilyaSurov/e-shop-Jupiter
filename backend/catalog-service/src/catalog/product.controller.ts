import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductCreateDTO, ProductUpdateDTO } from './dto/product.dto';

@Controller('api/products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  async findAll(
    @Query('priceFrom') priceFrom?: string,
    @Query('priceTo') priceTo?: string,
    @Query('categoryId') categoryId?: string,
    @Query('brand') brand?: string,
    @Query('inStock') inStock?: string,
  ) {
    const priceFromNum = priceFrom != null ? parseFloat(priceFrom) : undefined;
    const priceToNum = priceTo != null ? parseFloat(priceTo) : undefined;
    const inStockFilter = inStock === 'true' || inStock === '1';
    return this.productService.findAll({
      priceFrom: priceFromNum,
      priceTo: priceToNum,
      categoryId,
      brand,
      inStock: inStockFilter ? true : undefined,
    });
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.productService.findOne(id);
  }

  @Post()
  async create(@Body() dto: ProductCreateDTO) {
    return this.productService.create(dto);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: ProductUpdateDTO) {
    return this.productService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    await this.productService.remove(id);
  }
}