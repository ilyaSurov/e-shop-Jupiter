import { Module } from '@nestjs/common';
import { UploadController } from './upload.controller';
import { JwtAdminGuard } from '../auth/jwt-admin.guard';

@Module({
  controllers: [UploadController],
  providers: [JwtAdminGuard],
})
export class UploadModule {}
