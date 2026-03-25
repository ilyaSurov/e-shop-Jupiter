import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export type SettingsMap = Record<string, string>;

@Injectable()
export class SettingsService {
  constructor(private readonly prisma: PrismaService) {}

  async getAll(): Promise<SettingsMap> {
    const rows = await this.prisma.siteSetting.findMany();
    return Object.fromEntries(rows.map((r) => [r.key, r.value]));
  }

  async bulkUpsert(data: SettingsMap): Promise<SettingsMap> {
    const entries = Object.entries(data);
    await this.prisma.$transaction(
      entries.map(([key, value]) =>
        this.prisma.siteSetting.upsert({
          where: { key },
          update: { value },
          create: { key, value },
        }),
      ),
    );
    return this.getAll();
  }
}
