import { IsBoolean, IsIn, IsOptional, IsString, MaxLength } from 'class-validator';
import { Role } from '../../auth/decorators/roles.decorator';

export class UpdateUserDto {
  @IsOptional()
  @IsIn(['user', 'admin'], { message: 'role: допустимы значения user, admin' })
  role?: Role;

  @IsOptional()
  @IsBoolean()
  isBlocked?: boolean;
}

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  @MaxLength(120)
  fullName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  phone?: string;
}
