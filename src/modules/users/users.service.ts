import { Injectable } from '@nestjs/common';

import { UserRole } from './enum/user-roles.enum.js';
import { User } from './users.entity.js';
import {
  CreateUserDto,
  UpdateUserDto,
  UsersMapperDto,
  UsersResponseDto,
} from './dto/index.js';
import UsersRepository from './users.repository.js';

@Injectable()
class UsersService {
  constructor(
    private readonly repo: UsersRepository,
    private readonly mapper: UsersMapperDto,
  ) {}

  async createUser(createUserDto: CreateUserDto): Promise<UsersResponseDto> {
    const user: User = this.mapper.mapDtoToEntity(createUserDto);

    await this.repo.createUser(user);
    return this.mapper.mapEntityToDto(user);
  }

  async getAllActiveUsers(): Promise<UsersResponseDto[]> {
    const users: User[] = await this.repo.findAllActiveUsers();
    return this.mapper.mapEntityListToDto(users);
  }

  private async getActiveEntityById(id: number): Promise<User> {
    const foundUser: User | null = await this.repo.findUserById(id);
    if (!foundUser || !foundUser.active) {
      throw new Error();
    }
    return foundUser;
  }

  async getActiveUserById(id: number): Promise<UsersResponseDto> {
    const foundUser: User = await this.getActiveEntityById(id);
    return this.mapper.mapEntityToDto(foundUser);
  }

  async updateUser(id: number, userUpdateDto: UpdateUserDto): Promise<void> {
    const foundUser: User | null = await this.getActiveEntityById(id);

    if (foundUser) {
      Object.assign(foundUser, userUpdateDto);
      await this.repo.createUser(foundUser);
    }
  }

  async deleteUserById(id: number): Promise<void> {
    const foundUser: User = await this.getActiveEntityById(id);

    if (foundUser) {
      foundUser.active = false;
      await this.repo.createUser(foundUser);
    }
  }

  async restoreUserById(id: number): Promise<void> {
    const foundUser: User | null = await this.repo.findUserById(id);

    if (foundUser && !foundUser.active) {
      foundUser.active = true;
      await this.repo.createUser(foundUser);
    }
  }

  async setUserRole(id: number, role: UserRole): Promise<void> {
    const user: User = await this.getActiveEntityById(id);

    if (user) {
      user.userType = role;
      await this.repo.createUser(user);
    }
  }
}

export default UsersService;
