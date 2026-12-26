import { Repository } from 'typeorm';
import { Order } from './orders.entity.js';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { OrderStatus } from './enum/order-types.enum.js';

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
    return this.repo.find({
      relations: {
        admin: true,
        client: true,
        deliveryMan: true,
        product: true,
      },
    });
  }

  async findById(id: number): Promise<Order | null> {
    return this.repo.findOne({
      where: { id },
      relations: {
        admin: true,
        client: true,
        deliveryMan: true,
        product: true,
      },
    });
  }

  async findOrderByClientId(clientId: number): Promise<Order[]> {
    return this.repo.find({
      where: { client: { id: clientId } },
      relations: {
        admin: true,
        client: true,
        deliveryMan: true,
        product: true,
      },
    });
  }

  async removeOrderById(id: number): Promise<void> {
    await this.repo.delete({ id });
  }
}

export default OrdersRepository;
