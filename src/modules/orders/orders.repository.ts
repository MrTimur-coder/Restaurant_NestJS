import { Repository } from 'typeorm';
import { Order } from './orders.entity.js';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
class OrdersRepository {
  constructor(
    @InjectRepository(Order)
    private readonly repo: Repository<Order>,
  ) {}

  async createOrder(order: Order): Promise<Order> {
    return this.repo.save(order);
  }

  async findAllOrders(): Promise<Order[]> {
    return this.repo.find();
  }

  async findById(id: number): Promise<Order | null> {
    return this.repo.findOneBy({ id });
  }

  async removeOrderById(id: number): Promise<void> {
    await this.repo.delete({ id });
  }
}

export default OrdersRepository;
