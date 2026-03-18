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
  BadRequestException,
} from '@nestjs/common';
import { JwtAdminGuard } from '../auth/jwt-admin.guard';
import { CategoryService } from './category.service';
import { CategoryCreateDTO, CategoryUpdateDTO } from './dto/category.dto';

@Controller('api/admin/categories')
@UseGuards(JwtAdminGuard)
export class AdminCategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Get()
  async findAll(@Query('search') search?: string, @Query('type') type?: string) {
    const all = await this.categoryService.findAll();

    let result = all;
    if (search) {
      result = result.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase()),
      );
    }
    if (type === 'root') result = result.filter((c) => !c.parentId);
    if (type === 'sub') result = result.filter((c) => !!c.parentId);

    return result;
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.categoryService.findOne(id);
  }

  @Post()
  create(@Body() dto: CategoryCreateDTO) {
    return this.categoryService.create(dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: CategoryUpdateDTO) {
    return this.categoryService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    const category = await this.categoryService.findOne(id);
    const children = await this.categoryService.prisma.category.count({
      where: { parentId: category.id },
    });
    if (children > 0) {
      throw new BadRequestException('Нельзя удалить категорию с подкатегориями');
    }
    await this.categoryService.remove(id);
  }
}
