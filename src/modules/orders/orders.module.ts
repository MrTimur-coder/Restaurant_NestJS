import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './orders.entity.js';
import OrdersController from './orders.controller.js';
import OrdersService from './orders.service.js';
import { UsersModule } from '../users/users.module.js';
import { ProductsModule } from '../products/products.module.js';
import OrderMapperDto from './dto/order-mapper.dto.js';
import OrdersRepository from './orders.repository.js';

@Module({
  imports: [TypeOrmModule.forFeature([Order]), UsersModule, ProductsModule],
  controllers: [OrdersController],
  providers: [OrderMapperDto, OrdersRepository, OrdersService],
})
export class OrdersModule {}
