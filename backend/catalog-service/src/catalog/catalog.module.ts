import { Module } from '@nestjs/common';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { CategoryController } from './category.controller';
import { CategoryService } from './category.service';
import { AdminProductController } from './admin-product.controller';
import { AdminCategoryController } from './admin-category.controller';
import { JwtAdminGuard } from '../auth/jwt-admin.guard';

@Module({
  controllers: [ProductController, CategoryController, AdminProductController, AdminCategoryController],
  providers: [ProductService, CategoryService, JwtAdminGuard],
})
export class CatalogModule {}
