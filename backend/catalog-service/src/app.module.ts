import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatalogModule } from './catalog/catalog.module';
import { PrismaModule } from './prisma/prisma.module';
import { UploadModule } from './upload/upload.module';

@Module({
  imports: [
    PrismaModule,
    CatalogModule,
    UploadModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'changeme-jwt-secret',
      signOptions: { expiresIn: '15m' },
      global: true,
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
