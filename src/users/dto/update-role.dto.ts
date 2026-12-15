import { IsEnum } from 'class-validator';
import { UserRole } from '../../common/types';
export class UpdateRoleDto { @IsEnum(UserRole) role!: UserRole; }
