import { Injectable } from '@nestjs/common';
import { Product } from '../products.entity.js';
import { ProductCreateDto, ProductResponseDto } from './index.js';

@Injectable()
class ProductMapperDto {
  mapDtoToEntity(productCreateDto: ProductCreateDto): Product {
    const entity: Product = new Product();

    entity.name = productCreateDto.name;
    entity.description = productCreateDto.description;
    entity.price = productCreateDto.price;
    entity.product_category = productCreateDto.product_category;
    entity.image_url = productCreateDto.image_url;
    entity.is_available = productCreateDto.is_available;

    return entity;
  }

  mapEntityToDto(entity: Product): ProductResponseDto {
    const productResponseDto: ProductResponseDto = new Product();

    productResponseDto.id = entity.id;
    productResponseDto.name = entity.name;
    productResponseDto.description = entity.description;
    productResponseDto.image_url = entity.image_url;
    productResponseDto.price = entity.price;
    productResponseDto.product_category = entity.product_category;
    productResponseDto.is_available = entity.is_available;

    return productResponseDto;
  }

  mapEntityListToDto(entityList: Product[]): ProductResponseDto[] {
    return entityList.map((entity: Product) => this.mapEntityToDto(entity));
  }
}

export default ProductMapperDto;
