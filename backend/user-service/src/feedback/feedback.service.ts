import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateFeedbackDto {
  name?: string;
  email: string;
  subject?: string;
  message: string;
}

@Injectable()
export class FeedbackService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateFeedbackDto) {
    return this.prisma.feedback.create({
      data: {
        name: dto.name ?? null,
        email: dto.email,
        subject: dto.subject ?? 'question',
        message: dto.message,
        status: 'pending',
      },
    });
  }

  async findAll(query: {
    page?: number;
    limit?: number;
    status?: string;
    subject?: string;
  }) {
    const page = Math.max(1, query.page ?? 1);
    const limit = Math.min(100, Math.max(1, query.limit ?? 20));
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = {};
    if (query.status) where.status = query.status;
    if (query.subject) where.subject = query.subject;

    const [items, total] = await Promise.all([
      this.prisma.feedback.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.feedback.count({ where }),
    ]);

    return { data: items, total, page, limit };
  }

  async findApprovedReviews() {
    return this.prisma.feedback.findMany({
      where: { subject: 'review', status: 'approved' },
      orderBy: { createdAt: 'desc' },
      take: 20,
      select: { id: true, name: true, message: true, createdAt: true },
    });
  }

  async updateStatus(id: string, status: string) {
    const item = await this.prisma.feedback.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Обращение не найдено');
    return this.prisma.feedback.update({
      where: { id },
      data: { status },
    });
  }

  async remove(id: string) {
    const item = await this.prisma.feedback.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Обращение не найдено');
    await this.prisma.feedback.delete({ where: { id } });
  }
}
