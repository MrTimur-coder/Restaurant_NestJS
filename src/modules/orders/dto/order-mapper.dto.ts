import ProductMapperDto from '../../products/dto/product-mapper-dto.js';
import { Product } from '../../products/products.entity.js';
import UsersMapperDto from '../../users/dto/users-mapper.dto.js';
import { User } from '../../users/users.entity.js';
import { DeliveryStatus, OrderStatus } from '../enum/order-types.enum.js';
import { Order } from '../orders.entity.js';
import { CreateOrderDto } from './requests/create-order.dto.js';
import { Injectable } from '@nestjs/common';
import { OrderResponseDto } from './responses/response-order.dto.js';

@Injectable()
class OrderMapperDto {
  constructor(
    private readonly productMapper: ProductMapperDto,
    private readonly usersMapper: UsersMapperDto,
  ) {}

  mapDtoToEntity(
    createOrderDto: CreateOrderDto
  ): Order {
    const entity: Order = new Order();

    entity.quantity = createOrderDto.quantity ?? 1;
    entity.orderStatus = OrderStatus.IN_PROGRESS;
    entity.deliveryStatus = DeliveryStatus.DELIVERING;

    return entity;
  }

  mapEntityToDto(entity: Order): OrderResponseDto {
    const newOrder: OrderResponseDto = new OrderResponseDto();

    newOrder.id = entity.id;
    newOrder.admin = this.usersMapper.mapEntityToDto(entity.admin);
    newOrder.client = this.usersMapper.mapEntityToDto(entity.client);
    newOrder.deliveryMan = this.usersMapper.mapEntityToDto(entity.deliveryMan);
    newOrder.product = this.productMapper.mapEntityToDto(entity.product);
    newOrder.quantity = entity.quantity ?? 1;
    newOrder.totalPrice = entity.totalPrice;
    newOrder.deliveryStatus = entity.deliveryStatus;
    newOrder.orderStatus = entity.orderStatus;
    newOrder.orderedAt = entity.orderedAt;

    return newOrder;
  }

  mapEntityListToDto(entityList: Order[]): OrderResponseDto[] {
    return entityList.map((entity: Order) => this.mapEntityToDto(entity));
  }
}

export default OrderMapperDto;
