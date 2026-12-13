import { Injectable, NotFoundException } from '@nestjs/common';
import type { User } from '../common/interfaces/user.interface.js';

export const SAMPLE_USER_IDS = {
  customer: '11111111-1111-4111-8111-111111111111',
  agent: '22222222-2222-4222-8222-222222222222',
  admin: '33333333-3333-4333-8333-333333333333',
} as const;

@Injectable()
export class UsersService {
  private readonly users = new Map<string, User>([
    [SAMPLE_USER_IDS.customer, {
      id: SAMPLE_USER_IDS.customer,
      name: 'Amina Customer',
      email: 'amina.customer@example.com',
      role: 'customer',
      createdAt: new Date().toISOString(),
    }],
    [SAMPLE_USER_IDS.agent, {
      id: SAMPLE_USER_IDS.agent,
      name: 'Bekele Support',
      email: 'bekele.agent@example.com',
      role: 'agent',
      createdAt: new Date().toISOString(),
    }],
    [SAMPLE_USER_IDS.admin, {
      id: SAMPLE_USER_IDS.admin,
      name: 'Sara Admin',
      email: 'sara.admin@example.com',
      role: 'admin',
      createdAt: new Date().toISOString(),
    }],
  ]);

  findAll(): User[] {
    return [...this.users.values()];
  }

  findOne(id: string): User {
    const user = this.users.get(id);
    if (!user) {
      throw new NotFoundException(`User with ID "${id}" was not found`);
    }
    return user;
  }
}
