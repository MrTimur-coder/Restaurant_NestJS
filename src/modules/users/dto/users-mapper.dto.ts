import { Injectable } from '@nestjs/common';
import { UserRole } from '../enum/user-roles.enum.js';
import { User } from '../users.entity.js';
import { CreateUserDto } from './requests/create-user.dto.js';
import { UsersResponseDto } from './responses/users-response.dto.js';

@Injectable()
class UsersMapperDto {
  mapDtoToEntity(userCreateDto: CreateUserDto): User {
    const userEntity: User = new User();
    userEntity.name = userCreateDto.name;
    userEntity.email = userCreateDto.email;
    userEntity.password = userCreateDto.password;
    userEntity.userType = UserRole.CLIENT;
    userEntity.createdAt = new Date();
    userEntity.active = true;

    return userEntity;
  }

  mapEntityToDto(entity: UsersResponseDto): UsersResponseDto {
    const userResponseDto: UsersResponseDto = new User();
    userResponseDto.id = entity.id;
    userResponseDto.name = entity.name;
    userResponseDto.email = entity.email;
    userResponseDto.userType = entity.userType;
    userResponseDto.createdAt = entity.createdAt;
    return userResponseDto;
  }

  mapEntityListToDto(entityList: User[]): UsersResponseDto[] {
    return entityList.map((user: User) => this.mapEntityToDto(user));
  }
}

export default UsersMapperDto;
