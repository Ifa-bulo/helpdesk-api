import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import * as bcrypt from 'bcrypt';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole, toSafeUser } from '../common/types';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
@ApiTags('users') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(UserRole.ADMIN)
@Controller('users')
export class UsersController {
  constructor(private users: UsersService) {}
  @Post() async create(@Body() dto: CreateUserDto) {
    const user = this.users.createUser({ ...dto, email: dto.email.toLowerCase(), passwordHash: await bcrypt.hash(dto.password, 12) });
    return toSafeUser(user);
  }
  @Get() findAll() { return this.users.findAll().map(toSafeUser); }
  @Get(':id') findOne(@Param('id') id: string) {
    const user = this.users.findById(id); return user ? toSafeUser(user) : null;
  }
  @Patch(':id/role') updateRole(@Param('id') id: string, @Body() dto: UpdateRoleDto) {
    return toSafeUser(this.users.updateRole(id, dto.role));
  }
  @Delete(':id') remove(@Param('id') id: string) { return this.users.remove(id); }
}
