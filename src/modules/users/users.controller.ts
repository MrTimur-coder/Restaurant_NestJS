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
  UseGuards,
} from '@nestjs/common';
import {
  CreateUserDto,
  LoginDto,
  UpdateUserDto,
  UsersResponseDto,
  LoginResponseDto,
} from './dto/index.js';
import UsersService from './users.service.js';
import { UserRole } from './enum/user-roles.enum.js';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '../../guards/auth.guard.js';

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

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async loginUserRequest(
    @Body()
    loginDto: LoginDto,
  ): Promise<LoginResponseDto> {
    return await this.service.login(loginDto);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Get()
  async getAllUsersRequest(): Promise<UsersResponseDto[]> {
    return await this.service.getAllActiveUsers();
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Get(':id')
  async getActiveUserByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<UsersResponseDto> {
    return await this.service.getActiveUserById(id);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Put(':id')
  async updateUserByIdRequest(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<void> {
    await this.service.updateUser(id, updateUserDto);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Put('restore/:id')
  async restoreUserByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.restoreUserById(id);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Put(':userId/set-role/:role')
  async setUserRoleRequest(
    @Param('userId', ParseIntPipe) id: number,
    @Param('role', new ParseEnumPipe(UserRole)) role: UserRole,
  ): Promise<void> {
    await this.service.setUserRole(id, role);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Delete(':id')
  async deleteUserByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.deleteUserById(id);
  }
}

export default UsersController;
