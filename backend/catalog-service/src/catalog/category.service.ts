import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CategoryCreateDTO, CategoryUpdateDTO } from './dto/category.dto';

@Injectable()
export class CategoryService {
  constructor(readonly prisma: PrismaService) {}

  private toDTO(row: {
    id: string;
    name: string;
    slug: string;
    parentId: string | null;
    description: string | null;
    image: string | null;
    createdAt: Date;
    updatedAt: Date;
  }) {
    return {
      id: row.id,
      name: row.name,
      slug: row.slug,
      parentId: row.parentId,
      description: row.description,
      image: row.image,
      createdAt: row.createdAt.toISOString(),
      updatedAt: row.updatedAt.toISOString(),
    };
  }

  async findAll() {
    const list = await this.prisma.category.findMany({
      orderBy: { slug: 'asc' },
    });
    return list.map((row) => this.toDTO(row));
  }

  async findOne(id: string) {
    const category = await this.prisma.category.findUnique({ where: { id } });
    if (!category) throw new NotFoundException('Category not found');
    return this.toDTO(category);
  }

  async create(dto: CategoryCreateDTO) {
    const category = await this.prisma.category.create({
      data: {
        name: dto.name,
        slug: dto.slug,
        parentId: dto.parentId ?? undefined,
        description: dto.description ?? undefined,
        image: dto.image ?? undefined,
      },
    });
    return this.toDTO(category);
  }

  async update(id: string, dto: CategoryUpdateDTO) {
    await this.findOne(id);
    const category = await this.prisma.category.update({
      where: { id },
      data: {
        ...(dto.name != null && { name: dto.name }),
        ...(dto.slug != null && { slug: dto.slug }),
        ...(dto.parentId !== undefined && { parentId: dto.parentId }),
        ...(dto.description !== undefined && { description: dto.description }),
        ...(dto.image !== undefined && { image: dto.image }),
      },
    });
    return this.toDTO(category);
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.category.delete({ where: { id } });
  }
}
