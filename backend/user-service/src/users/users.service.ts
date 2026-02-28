import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuthService } from '../auth/auth.service';
import { UpdateUserDto } from './dto/update-user.dto';

export interface UserDTO {
  id: string;
  email: string;
  role: string;
  createdAt?: string;
}

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly authService: AuthService,
  ) {}

  async getMe(userId: string): Promise<UserDTO> {
    return this.authService.getProfile(userId);
  }

  async findAll(): Promise<UserDTO[]> {
    const users = await this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: { id: true, email: true, role: true, createdAt: true },
    });
    return users.map((u) => ({
      id: u.id,
      email: u.email,
      role: u.role,
      createdAt: u.createdAt?.toISOString(),
    }));
  }

  async update(id: string, dto: UpdateUserDto): Promise<UserDTO> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('Пользователь не найден');
    if (!dto.role) return this.toDTO(user);
    const updated = await this.prisma.user.update({
      where: { id },
      data: { role: dto.role as string },
    });
    return this.toDTO(updated);
  }

  private toDTO(user: { id: string; email: string; role: string; createdAt?: Date }): UserDTO {
    return {
      id: user.id,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt?.toISOString(),
    };
  }
}
