import { Injectable } from '@nestjs/common';
import ProductsRepository from './products.repository.js';
import {
  ProductCreateDto,
  ProductMapperDto,
  ProductResponseDto,
  ProductUpdateDto,
} from './dto/index.js';
import { Product } from './products.entity.js';
import { EntityNotFoundException } from '../../exceptions/index.js';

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

    if (!products || products.length === 0) {
      throw new EntityNotFoundException('product');
    }
    return this.mapper.mapEntityListToDto(products);
  }

  async getAllAvailableProducts(): Promise<ProductResponseDto[]> {
    const products: Product[] = await this.repo.findAllByAvailableProduct();

    if (!products || products.length === 0) {
      throw new EntityNotFoundException('product');
    }
    return this.mapper.mapEntityListToDto(products);
  }

  async getProductById(id: number): Promise<ProductResponseDto> {
    const product: Product | null = await this.repo.findById(id);
    if (!product) {
      throw new EntityNotFoundException('product', id);
    }
    return this.mapper.mapEntityToDto(product);
  }

  async getActiveEntityById(id: number): Promise<Product> {
    const product: Product | null = await this.repo.findByAvailableProduct(id);

    if (!product) {
      throw new EntityNotFoundException('product', id);
    }

    return product;
  }

  async updateProductById(
    id: number,
    updateProductDto: ProductUpdateDto,
  ): Promise<ProductResponseDto> {
    const product: Product | null = await this.repo.findById(id);

    if (!product) {
      throw new EntityNotFoundException('product', id);
    }

    Object.assign(product, updateProductDto);

    const updatedProduct = await this.repo.createProduct(product);
    return this.mapper.mapEntityToDto(updatedProduct);
  }

  async removeProductById(id: number): Promise<ProductResponseDto> {
    const foundProduct = await this.getActiveEntityById(id);

    await this.repo.removeProductById(foundProduct.id);
    return this.mapper.mapEntityToDto(foundProduct);
  }
}

export default ProductsService;
