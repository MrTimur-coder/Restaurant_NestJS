import { Injectable, UnauthorizedException } from '@nestjs/common';

import { UserRole } from './enum/user-roles.enum.js';
import { User } from './users.entity.js';
import {
  CreateUserDto,
  LoginDto,
  UpdateUserDto,
  UsersMapperDto,
  UsersResponseDto,
  LoginResponseDto
} from './dto/index.js';
import UsersRepository from './users.repository.js';
import {
  EntityCreateException,
  EntityNotFoundException,
} from '../../exceptions/index.js';
import { comparePassword, hashPassword } from '../../utils/hash.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
class UsersService {
  constructor(
    private readonly repo: UsersRepository,
    private readonly mapper: UsersMapperDto,
    private readonly jwtService: JwtService,
  ) {}

  async createUser(createUserDto: CreateUserDto): Promise<UsersResponseDto> {
    const isEmailExist = await this.repo.checkIsEmailExist(createUserDto.email);
    if (isEmailExist) {
      throw new EntityCreateException('User', 'email');
    }

    const user: User = this.mapper.mapDtoToEntity(createUserDto);
    user.password = await hashPassword(createUserDto.password);

    await this.repo.createUser(user);
    return this.mapper.mapEntityToDto(user);
  }

  async login(loginDto: LoginDto): Promise<LoginResponseDto> {
    const user: User | null = await this.repo.findUserByEmail(loginDto.email);
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isPasswordValid = await comparePassword(
      loginDto.password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const payload = { id: user.id, email: user.email, userType: user.userType };
    const accessToken = await this.jwtService.signAsync(payload);

    return { accessToken, user: this.mapper.mapEntityToDto(user) };
  }

  async getAllActiveUsers(): Promise<UsersResponseDto[]> {
    const users: User[] = await this.repo.findAllActiveUsers();

    if (!users || users.length === 0) {
      throw new EntityNotFoundException('User');
    }

    return this.mapper.mapEntityListToDto(users);
  }

  async getActiveEntityById(id: number): Promise<User> {
    const foundUser: User | null = await this.repo.findUserById(id);
    if (!foundUser || !foundUser.active) {
      throw new EntityNotFoundException('User', id);
    }
    return foundUser;
  }

  async getActiveUserById(id: number): Promise<UsersResponseDto> {
    const foundUser: User = await this.getActiveEntityById(id);
    return this.mapper.mapEntityToDto(foundUser);
  }

  async updateUser(id: number, userUpdateDto: UpdateUserDto): Promise<void> {
    const foundUser: User | null = await this.getActiveEntityById(id);

    foundUser.name = userUpdateDto.newName;
    await this.repo.createUser(foundUser);
  }

  async deleteUserById(id: number): Promise<void> {
    const foundUser: User = await this.getActiveEntityById(id);

    foundUser.active = false;
    await this.repo.createUser(foundUser);
  }

  async restoreUserById(id: number): Promise<void> {
    const foundUser: User | null = await this.repo.findUserById(id);

    if (foundUser && !foundUser.active) {
      foundUser.active = true;
      await this.repo.createUser(foundUser);
    } else {
      throw new EntityNotFoundException('User', id);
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
