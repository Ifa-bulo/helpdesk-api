import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { toSafeUser, UserRole } from '../common/types';
@Injectable()
export class AuthService {
  constructor(private users: UsersService, private jwt: JwtService) {}
  async register(dto: RegisterDto) {
    if (this.users.findByEmail(dto.email)) throw new ConflictException('Email is already registered');
    const passwordHash = await bcrypt.hash(dto.password, 12);
    const user = this.users.createUser({ name: dto.name, email: dto.email.toLowerCase(), passwordHash, role: UserRole.CUSTOMER });
    return { user: toSafeUser(user), ...(await this.issueToken(user.id, user.email, user.role)) };
  }
  async login(dto: LoginDto) {
    const user = this.users.findByEmail(dto.email.toLowerCase());
    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) throw new UnauthorizedException('Invalid email or password');
    return { user: toSafeUser(user), ...(await this.issueToken(user.id, user.email, user.role)) };
  }
  private async issueToken(sub: string, email: string, role: UserRole) {
    return { accessToken: await this.jwt.signAsync({ sub, email, role }), tokenType: 'Bearer' };
  }
}
