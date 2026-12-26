import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './products.entity.js';
import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';

@Injectable()
class ProductsRepository {
  constructor(
    @InjectRepository(Product)
    private readonly repo: Repository<Product>,
  ) {}

  async createProduct(product: Product): Promise<Product> {
    return this.repo.save(product);
  }

  async findAllProducts(): Promise<Product[]> {
    return this.repo.find();
  }

  async findAllByAvailableProduct(): Promise<Product[]> {
    return this.repo.findBy({ is_available: true });
  }

  async findByAvailableProduct(id: number): Promise<Product | null> {
    return this.repo.findOneBy({ id, is_available: true });
  }

  async findById(id: number): Promise<Product | null> {
    return this.repo.findOneBy({ id });
  }

  async removeProductById(id: number): Promise<void> {
    await this.repo.delete({ id });
  }
}

export default ProductsRepository;
