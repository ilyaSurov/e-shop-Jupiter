import * as path from 'path';
import * as dotenv from 'dotenv';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.enableCors({
    origin: ['http://localhost:3000', 'http://localhost:5173', 'http://26.84.166.84:3000', 'http://26.84.166.84:5173'],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders: 'Content-Type, Authorization',
    credentials: true,
  });
  app.useStaticAssets(path.join(process.cwd(), 'uploads'), { prefix: '/uploads' });
  const port = process.env.PORT || 3002;
  const host = process.env.HOST || 'localhost';
  await app.listen(port, host);
}

bootstrap();
