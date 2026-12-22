import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './products.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Product])],
})
export class ProductsModule {}
