import { Injectable } from '@nestjs/common';
import ProductsRepository from './products.repository.js';
import {
  ProductCreateDto,
  ProductMapperDto,
  ProductResponseDto,
  ProductUpdateDto,
} from './dto/index.js';
import { Product } from './products.entity.js';

@Injectable()
class ProductsService {
  constructor(
    private readonly repo: ProductsRepository,
    private readonly mapper: ProductMapperDto,
  ) {}

  async createProduct(
    createProductDto: ProductCreateDto,
  ): Promise<ProductResponseDto> {
    const entity: Product = this.mapper.mapDtoToEntity(createProductDto);
    await this.repo.createProduct(entity);
    return this.mapper.mapEntityToDto(entity);
  }

  async getAllProducts(): Promise<ProductResponseDto[]> {
    const products: Product[] = await this.repo.findAllProducts();
    return this.mapper.mapEntityListToDto(products);
  }

  async getProductById(id: number): Promise<ProductResponseDto> {
    const product: Product | null = await this.repo.findById(id);
    if (!product) {
      throw new Error();
    }
    return this.mapper.mapEntityToDto(product);
  }

  async updateProductById(
    id: number,
    updateProductDto: ProductUpdateDto,
  ): Promise<ProductResponseDto> {
    const product: Product | null = await this.repo.findById(id);

    if (!product) {
      throw new Error();
    }

    Object.assign(product, updateProductDto);
    await this.repo.createProduct(product);
    return this.mapper.mapEntityToDto(product);
  }

  async removeProductById(id: number): Promise<ProductResponseDto> {
    const foundProduct = await this.repo.findById(id);

    if (!foundProduct) {
      throw new Error();
    }

    await this.repo.removeProductById(foundProduct.id);
    return this.mapper.mapEntityToDto(foundProduct);
  }
}

export default ProductsService;
