import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users.entity.js';
import { UsersMapperDto } from './dto/index.js';
import UsersRepository from './users.repository.js';
import UsersService from './users.service.js';
import UsersController from './users.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [UsersMapperDto, UsersRepository, UsersService],
  exports: [UsersService, UsersMapperDto],
})
export class UsersModule {}
