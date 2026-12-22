import { DeliveryStatus, OrderStatus } from '../../enum/order-types.enum.js';

export class OrderResponseDto {
  id: number;
  customerId: number;
  productId: number;
  quantity: number;
  totalPrice: number;
  orderStatus: OrderStatus;
  deliveryStatus: DeliveryStatus;
  orderedAt: Date;
}
