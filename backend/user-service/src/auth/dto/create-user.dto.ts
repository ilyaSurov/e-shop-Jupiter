import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class UserCreateDto {
  @IsEmail({}, { message: 'Некорректный email' })
  email: string;

  @IsString()
  @MinLength(6, { message: 'Пароль не менее 6 символов' })
  password: string;

  @IsOptional()
  @IsString()
  role?: string;
}
