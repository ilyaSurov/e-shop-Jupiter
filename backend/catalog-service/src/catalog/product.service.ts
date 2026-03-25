import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProductCreateDTO, ProductUpdateDTO } from './dto/product.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class ProductService {
  constructor(readonly prisma: PrismaService) {}

  private toDTO(row: {
    id: string;
    name: string;
    price: Prisma.Decimal;
    inStock: number;
    description: string | null;
    mainImage: string | null;
    images: string[];
    categoryId: string | null;
    sku: string | null;
    brand: string | null;
    characteristics: unknown;
    createdAt: Date;
    updatedAt: Date;
  }) {
    return {
      id: row.id,
      name: row.name,
      price: Number(row.price),
      inStock: row.inStock,
      description: row.description,
      mainImage: row.mainImage,
      images: row.images,
      categoryId: row.categoryId,
      sku: row.sku,
      brand: row.brand,
      characteristics: row.characteristics as Record<string, unknown> | null,
      createdAt: row.createdAt.toISOString(),
      updatedAt: row.updatedAt.toISOString(),
    };
  }

  async findAll(query: {
    priceFrom?: number;
    priceTo?: number;
    categoryId?: string;
    brand?: string;
    inStock?: boolean;
  }) {
    const where: Prisma.ProductWhereInput = {};
    if (query.priceFrom != null || query.priceTo != null) {
      where.price = {
        ...(query.priceFrom != null && { gte: query.priceFrom }),
        ...(query.priceTo != null && { lte: query.priceTo }),
      };
    }
    if (query.categoryId) where.categoryId = query.categoryId;
    if (query.brand) where.brand = query.brand;
    if (query.inStock === true) where.inStock = { gt: 0 };

    const list = await this.prisma.product.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
    return list.map((row) => this.toDTO(row));
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product) throw new NotFoundException('Product not found');
    return this.toDTO(product);
  }

  async create(dto: ProductCreateDTO) {
    const product = await this.prisma.product.create({
      data: {
        name: dto.name,
        price: dto.price,
        inStock: dto.inStock ?? 0,
        description: dto.description ?? undefined,
        mainImage: dto.mainImage ?? undefined,
        images: dto.images ?? [],
        categoryId: dto.categoryId ?? undefined,
        sku: dto.sku ?? undefined,
        brand: dto.brand ?? undefined,
        characteristics: dto.characteristics as Prisma.InputJsonValue | undefined,
      },
    });
    return this.toDTO(product);
  }

  async update(id: string, dto: ProductUpdateDTO) {
    await this.findOne(id);
    const product = await this.prisma.product.update({
      where: { id },
      data: {
        ...(dto.name != null && { name: dto.name }),
        ...(dto.price != null && { price: dto.price }),
        ...(dto.inStock != null && { inStock: dto.inStock }),
        ...(dto.description !== undefined && { description: dto.description }),
        ...(dto.mainImage !== undefined && { mainImage: dto.mainImage }),
        ...(dto.images !== undefined && { images: dto.images }),
        ...(dto.categoryId !== undefined && {
          category: dto.categoryId ? { connect: { id: dto.categoryId } } : { disconnect: true },
        }),
        ...(dto.sku !== undefined && { sku: dto.sku }),
        ...(dto.brand !== undefined && { brand: dto.brand }),
        ...(dto.characteristics !== undefined && {
          characteristics: dto.characteristics as Prisma.InputJsonValue,
        }),
      },
    });
    return this.toDTO(product);
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.product.delete({ where: { id } });
  }
}
