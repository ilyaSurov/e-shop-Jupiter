import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: ['http://localhost:3000', 'http://localhost:5173', 'http://26.84.166.84:3000', 'http://26.84.166.84:5173'],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders: 'Content-Type, Authorization',
    credentials: true,
  });
  const port = process.env.PORT || 3003;
  const host = process.env.HOST || 'localhost';
  await app.listen(port, host);
}

bootstrap();
