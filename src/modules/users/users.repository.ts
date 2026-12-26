import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './users.entity.js';
import { Repository } from 'typeorm';

@Injectable()
class UsersRepository {
  constructor(
    @InjectRepository(User)
    private readonly repo: Repository<User>,
  ) {}

  async createUser(user: User): Promise<User> {
    return this.repo.save(user);
  }

  async findAllActiveUsers(): Promise<User[]> {
    return this.repo.findBy({ active: true });
  }

  async findUserById(id: number): Promise<User | null> {
    return this.repo.findOneBy({ id });
  }

  async findUserByEmail(email: string): Promise<User | null> {
    return this.repo.findOneBy({ email });
  }

  async deleteUserById(id: number): Promise<void> {
    await this.repo.delete({ id });
  }

  async checkIsEmailExist(email: string): Promise<boolean> {
    return this.repo.existsBy({ email });
  }
}

export default UsersRepository;
