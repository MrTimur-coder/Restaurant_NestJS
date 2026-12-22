import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseEnumPipe,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { CreateUserDto, UpdateUserDto, UsersResponseDto } from './dto/index.js';
import UsersService from './users.service.js';
import { UserRole } from './enum/user-roles.enum.js';

@Controller('users')
class UsersController {
  constructor(private readonly service: UsersService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createUserRequest(
    @Body() createUserDto: CreateUserDto,
  ): Promise<UsersResponseDto> {
    return await this.service.createUser(createUserDto);
  }

  @Get()
  async getAllUsersRequest(): Promise<UsersResponseDto[]> {
    return await this.service.getAllActiveUsers();
  }

  @Get(':id')
  async getActiveUserByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<UsersResponseDto> {
    return await this.service.getActiveUserById(id);
  }

  @Put(':id')
  async updateUserByIdRequest(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<void> {
    await this.service.updateUser(id, updateUserDto);
  }

  @Put('restore/:id')
  async restoreUserByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.restoreUserById(id);
  }

  @Put(':userId/set-role/:role')
  async setUserRoleRequest(
    @Param('userId', ParseIntPipe) id: number,
    @Param('role', new ParseEnumPipe(UserRole)) role: UserRole,
  ): Promise<void> {
    await this.service.setUserRole(id, role);
  }

  @Delete(':id')
  async deleteUserByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.deleteUserById(id);
  }
}

export default UsersController;
