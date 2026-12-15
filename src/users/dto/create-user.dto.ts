import { IsEmail, IsEnum, IsString, MinLength, MaxLength } from 'class-validator';
import { UserRole } from '../../common/types';
export class CreateUserDto {
  @IsString() @MinLength(2) @MaxLength(80) name!: string;
  @IsEmail() email!: string;
  @IsString() @MinLength(10) @MaxLength(72) password!: string;
  @IsEnum({ AGENT: UserRole.AGENT, ADMIN: UserRole.ADMIN }) role!: UserRole.AGENT | UserRole.ADMIN;
}
