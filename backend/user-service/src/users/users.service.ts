import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuthService } from '../auth/auth.service';
import { UpdateUserDto, UpdateProfileDto } from './dto/update-user.dto';
import { Prisma } from '@prisma/client';

export interface UserDTO {
  id: string;
  email: string;
  role: string;
  isBlocked: boolean;
  fullName?: string | null;
  phone?: string | null;
  createdAt?: string;
}

export interface AdminUsersQuery {
  page?: number;
  limit?: number;
  search?: string;
  role?: string;
  isBlocked?: boolean;
}

export interface PaginatedUsersDTO {
  data: UserDTO[];
  total: number;
  page: number;
  limit: number;
}

const USER_SELECT = {
  id: true,
  email: true,
  role: true,
  isBlocked: true,
  fullName: true,
  phone: true,
  createdAt: true,
} as const;

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly authService: AuthService,
  ) {}

  async getMe(userId: string): Promise<UserDTO> {
    const u = await this.prisma.user.findUnique({
      where: { id: userId },
      select: USER_SELECT,
    });
    if (!u) throw new NotFoundException('Пользователь не найден');
    return this.toDTO(u);
  }

  async findAll(): Promise<UserDTO[]> {
    const users = await this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: USER_SELECT,
    });
    return users.map((u) => this.toDTO(u));
  }

  async findAllAdmin(query: AdminUsersQuery): Promise<PaginatedUsersDTO> {
    const page = Math.max(1, query.page ?? 1);
    const limit = Math.min(100, Math.max(1, query.limit ?? 20));
    const skip = (page - 1) * limit;

    const where: Prisma.UserWhereInput = {};
    if (query.search) {
      where.email = { contains: query.search, mode: 'insensitive' };
    }
    if (query.role) where.role = query.role;
    if (query.isBlocked != null) where.isBlocked = query.isBlocked;

    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        select: USER_SELECT,
        skip,
        take: limit,
      }),
      this.prisma.user.count({ where }),
    ]);

    return { data: users.map((u) => this.toDTO(u)), total, page, limit };
  }

  async findOneAdmin(id: string): Promise<UserDTO> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: USER_SELECT,
    });
    if (!user) throw new NotFoundException('Пользователь не найден');
    return this.toDTO(user);
  }

  async update(id: string, dto: UpdateUserDto): Promise<UserDTO> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('Пользователь не найден');
    const data: Prisma.UserUpdateInput = {};
    if (dto.role != null) data.role = dto.role as string;
    if (dto.isBlocked != null) data.isBlocked = dto.isBlocked;
    const updated = await this.prisma.user.update({
      where: { id },
      data,
      select: USER_SELECT,
    });
    return this.toDTO(updated);
  }

  async updateProfile(userId: string, dto: UpdateProfileDto): Promise<UserDTO> {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('Пользователь не найден');
    const data: Prisma.UserUpdateInput = {};
    if (dto.fullName !== undefined) data.fullName = dto.fullName || null;
    if (dto.phone !== undefined) data.phone = dto.phone || null;
    const updated = await this.prisma.user.update({
      where: { id: userId },
      data,
      select: USER_SELECT,
    });
    return this.toDTO(updated);
  }

  private toDTO(user: {
    id: string;
    email: string;
    role: string;
    isBlocked: boolean;
    fullName?: string | null;
    phone?: string | null;
    createdAt?: Date | null;
  }): UserDTO {
    return {
      id: user.id,
      email: user.email,
      role: user.role,
      isBlocked: user.isBlocked,
      fullName: user.fullName ?? null,
      phone: user.phone ?? null,
      createdAt: user.createdAt?.toISOString(),
    };
  }
}
