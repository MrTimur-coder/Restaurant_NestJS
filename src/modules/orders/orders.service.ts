import { CreateOrderDto } from './dto/requests/create-order.dto.js';
import { Injectable } from '@nestjs/common';
import OrderMapperDto from './dto/order-mapper.dto.js';
import UsersService from '../users/users.service.js';
import ProductsService from '../products/products.service.js';
import { OrderResponseDto } from './dto/index.js';
import { Order } from './orders.entity.js';
import OrdersRepository from './orders.repository.js';
import { DeliveryStatus, OrderStatus } from './enum/order-types.enum.js';
import { UserRole } from '../users/enum/user-roles.enum.js';
import { EntityNotFoundException } from '../../exceptions/index.js';
import { RoleMismatchException } from '../../exceptions/role-mismatch.exception.js';

@Injectable()
class OrdersService {
  constructor(
    private readonly repo: OrdersRepository,
    private readonly mapper: OrderMapperDto,
    private readonly userService: UsersService,
    private readonly productService: ProductsService,
  ) {}

  async createOrder(createOrderDto: CreateOrderDto): Promise<OrderResponseDto> {
    const order: Order = this.mapper.mapDtoToEntity(createOrderDto);

    const admin = await this.userService.getActiveEntityById(
      createOrderDto.adminId,
    );
    const client = await this.userService.getActiveEntityById(
      createOrderDto.clientId,
    );
    const deliveryMan = await this.userService.getActiveEntityById(
      createOrderDto.deliveryManId,
    );
    const product = await this.productService.getActiveEntityById(
      createOrderDto.productId,
    );

    if (!admin || admin.userType !== UserRole.ADMIN) {
      throw new RoleMismatchException('Order', UserRole.ADMIN, admin.userType);
    }
    if (!client || client.userType !== UserRole.CLIENT) {
      throw new RoleMismatchException(
        'Order',
        UserRole.CLIENT,
        client.userType,
      );
    }
    if (!deliveryMan || deliveryMan.userType !== UserRole.DELIVERY_MAN) {
      throw new RoleMismatchException(
        'Order',
        UserRole.DELIVERY_MAN,
        deliveryMan.userType,
      );
    }
    if (!product) {
      throw new EntityNotFoundException('order');
    }

    order.admin = admin;
    order.client = client;
    order.deliveryMan = deliveryMan;
    order.product = product;

    order.totalPrice = Number(product.price) * (order.quantity ?? 1);

    const savedOrder = await this.repo.createOrder(order);
    return this.mapper.mapEntityToDto(savedOrder);
  }

  async getAllOrders(): Promise<OrderResponseDto[]> {
    const foundOrder = await this.repo.findAllOrders();

    if (foundOrder.length === 0) {
      throw new EntityNotFoundException('Order');
    }

    return this.mapper.mapEntityListToDto(foundOrder);
  }

  async getEntityById(id: number): Promise<Order> {
    const foundOrder: Order | null = await this.repo.findById(id);

    if (!foundOrder) {
      throw new EntityNotFoundException('order', id);
    }

    return foundOrder;
  }

  async getOrderById(id: number): Promise<OrderResponseDto> {
    const newOrder: Order = await this.getEntityById(id);
    return this.mapper.mapEntityToDto(newOrder);
  }

  async getOrderByClientId(clientId: number): Promise<OrderResponseDto[]> {
    const orders = await this.repo.findOrderByClientId(clientId);

    if (!orders || orders.length === 0) {
      throw new EntityNotFoundException('order', clientId);
    }

    return this.mapper.mapEntityListToDto(orders);
  }

  async updateOrderStatus(
    id: number,
    status: OrderStatus,
  ): Promise<OrderResponseDto> {
    const foundOrder: Order = await this.getEntityById(id);
    foundOrder.orderStatus = status;

    const updateOrder = await this.repo.createOrder(foundOrder);
    return this.mapper.mapEntityToDto(updateOrder);
  }

  async updateDeliveryStatus(
    id: number,
    status: DeliveryStatus,
  ): Promise<OrderResponseDto> {
    const foundOrder: Order = await this.getEntityById(id);
    foundOrder.deliveryStatus = status;

    const updateOrder = await this.repo.createOrder(foundOrder);
    return this.mapper.mapEntityToDto(updateOrder);
  }

  async removeOrderById(id: number): Promise<OrderResponseDto> {
    const foundOrder: Order | null = await this.getEntityById(id);
    await this.repo.removeOrderById(foundOrder.id);
    return this.mapper.mapEntityToDto(foundOrder);
  }
}

export default OrdersService;
