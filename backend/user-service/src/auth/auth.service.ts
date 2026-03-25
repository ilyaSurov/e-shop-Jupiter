import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { UserCreateDto } from './dto/create-user.dto';
import { UserLoginDto } from './dto/login.dto';

const SALT_ROUNDS = 10;

export interface JwtPayload {
  sub: string;
  email: string;
  role: string;
}

export interface UserDTO {
  id: string;
  email: string;
  role: string;
  fullName?: string | null;
  phone?: string | null;
  createdAt?: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  private get accessSecret(): string {
    return process.env.JWT_SECRET || 'default-access-secret';
  }

  private get accessExpiresIn(): string {
    return process.env.JWT_EXPIRES_IN || '15m';
  }

  private get refreshSecret(): string {
    return process.env.JWT_REFRESH_SECRET || 'default-refresh-secret';
  }

  private get refreshExpiresIn(): string {
    return process.env.JWT_REFRESH_EXPIRES_IN || '7d';
  }

  private toUserDTO(user: User): UserDTO {
    return {
      id: user.id,
      email: user.email,
      role: user.role,
      fullName: (user as any).fullName ?? null,
      phone: (user as any).phone ?? null,
      createdAt: user.createdAt?.toISOString(),
    };
  }

  async register(dto: UserCreateDto): Promise<UserDTO> {
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email.toLowerCase() },
    });
    if (existing) {
      throw new ConflictException('Пользователь с таким email уже существует');
    }
    const hashedPassword = await bcrypt.hash(dto.password, SALT_ROUNDS);
    const role = dto.role === 'admin' ? 'admin' : 'user';
    const user = await this.prisma.user.create({
      data: {
        email: dto.email.toLowerCase(),
        password: hashedPassword,
        role,
      },
    });
    return this.toUserDTO(user);
  }

  async login(dto: UserLoginDto): Promise<{ access: string; refresh: string }> {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email.toLowerCase() },
    });
    if (!user) {
      throw new UnauthorizedException('Неверный email или пароль');
    }
    const isMatch = await bcrypt.compare(dto.password, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Неверный email или пароль');
    }
    return this.generateTokenPair(user);
  }

  private async generateTokenPair(user: User): Promise<{
    access: string;
    refresh: string;
  }> {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };
    const access = this.jwtService.sign(payload, {
      secret: this.accessSecret,
      expiresIn: this.accessExpiresIn,
    });
    const refresh = this.jwtService.sign(payload, {
      secret: this.refreshSecret,
      expiresIn: this.refreshExpiresIn,
    });
    return { access, refresh };
  }

  async refresh(refreshToken: string): Promise<{ access: string; refresh: string }> {
    if (!refreshToken) {
      throw new UnauthorizedException('Refresh token обязателен');
    }
    let payload: JwtPayload;
    try {
      payload = this.jwtService.verify<JwtPayload>(refreshToken, {
        secret: this.refreshSecret,
      });
    } catch {
      throw new UnauthorizedException('Недействительный или истёкший refresh token');
    }
    const user = await this.prisma.user.findUnique({
      where: { id: payload.sub },
    });
    if (!user) {
      throw new UnauthorizedException('Пользователь не найден');
    }
    return this.generateTokenPair(user);
  }

  async getProfile(userId: string): Promise<UserDTO> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user) {
      throw new UnauthorizedException('Пользователь не найден');
    }
    return this.toUserDTO(user);
  }
}
