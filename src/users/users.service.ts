import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { OnModuleInit } from '@nestjs/common';
import { User, UserRole } from '../common/types';
@Injectable()
export class UsersService implements OnModuleInit {
  constructor(private config: ConfigService) {}
  async onModuleInit() {
    const email = this.config.get<string>('BOOTSTRAP_ADMIN_EMAIL');
    const password = this.config.get<string>('BOOTSTRAP_ADMIN_PASSWORD');
    if (email && password && this.users.size === 0) {
      this.createUser({ name: 'Initial Administrator', email: email.toLowerCase(), passwordHash: await bcrypt.hash(password, 12), role: UserRole.ADMIN });
    }
  }
  private readonly users = new Map<string, User>();
  createUser(input: Pick<User, 'name' | 'email' | 'passwordHash' | 'role'>): User {
    if (this.findByEmail(input.email)) throw new ConflictException('Email already exists');
    const user: User = { ...input, id: randomUUID(), createdAt: new Date() };
    this.users.set(user.id, user); return user;
  }
  findById(id: string) { return this.users.get(id); }
  findByEmail(email: string) { return [...this.users.values()].find(u => u.email === email.toLowerCase()); }
  findAll() { return [...this.users.values()]; }
  updateRole(id: string, role: UserRole) {
    const user = this.users.get(id); if (!user) throw new NotFoundException('User not found');
    user.role = role; return user;
  }
  remove(id: string) { if (!this.users.delete(id)) throw new NotFoundException('User not found'); return { deleted: true }; }
}
