import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import * as path from 'path';
import * as fs from 'fs';
import * as dotenv from 'dotenv';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    // На Windows/Nest CLI рабочая директория и порядок инициализации могут
    // привести к тому, что `.env` не будет загружен к моменту создания PrismaClient.
    // Поэтому подхватываем `DATABASE_URL` максимально рано и надёжно.
    const envLocalPath = path.resolve(process.cwd(), '.env.local');
    const envPath = path.resolve(process.cwd(), '.env');

    if (!process.env.DATABASE_URL) {
      dotenv.config({ path: envLocalPath });
      dotenv.config({ path: envPath });
    }

    let dbUrl = process.env.DATABASE_URL;
    if (!dbUrl) {
      const tryParse = (p: string) => {
        if (!fs.existsSync(p)) return undefined;
        const parsed = dotenv.parse(fs.readFileSync(p));
        return parsed.DATABASE_URL;
      };
      dbUrl = tryParse(envLocalPath) ?? tryParse(envPath);
      if (dbUrl) process.env.DATABASE_URL = dbUrl;
    }

    super(
      dbUrl
        ? {
            datasources: {
              db: { url: dbUrl },
            },
          }
        : undefined,
    );
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
