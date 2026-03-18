import { IsBoolean, IsIn, IsOptional } from 'class-validator';
import { Role } from '../../auth/decorators/roles.decorator';

export class UpdateUserDto {
  @IsOptional()
  @IsIn(['user', 'admin'], { message: 'role: допустимы значения user, admin' })
  role?: Role;

  @IsOptional()
  @IsBoolean()
  isBlocked?: boolean;
}
