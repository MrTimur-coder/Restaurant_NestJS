import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './products.entity.js';
import ProductsController from './products.controller.js';
import ProductsService from './products.service.js';
import ProductsRepository from './products.repository.js';
import ProductMapperDto from './dto/product-mapper-dto.js';

@Module({
  imports: [TypeOrmModule.forFeature([Product])],
  controllers: [ProductsController],
  providers: [ProductMapperDto, ProductsRepository, ProductsService],
  exports: [ProductMapperDto, ProductsService],
})
export class ProductsModule {}
