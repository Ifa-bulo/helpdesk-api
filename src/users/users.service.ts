import { Injectable } from '@nestjs/common';
import type { User } from '../common/interfaces/user.interface.js';

@Injectable()
export class UsersService {
  /**
   * Temporary in-memory storage.
   * Data is lost when the application restarts.
   */
  private readonly users = new Map<string, User>();
}
