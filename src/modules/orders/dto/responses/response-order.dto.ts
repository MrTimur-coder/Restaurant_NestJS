import { ProductResponseDto } from '../../../products/dto/index.js';
import { UsersResponseDto } from '../../../users/dto/index.js';
import { DeliveryStatus, OrderStatus } from '../../enum/order-types.enum.js';

export class OrderResponseDto {
  id: number;
  admin: UsersResponseDto;
  client: UsersResponseDto;
  deliveryMan: UsersResponseDto;
  product: ProductResponseDto;
  quantity: number;
  totalPrice: number;
  orderStatus: OrderStatus;
  deliveryStatus: DeliveryStatus;
  orderedAt: Date;
}
