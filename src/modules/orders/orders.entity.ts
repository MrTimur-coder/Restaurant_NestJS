import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Product } from '../products/products.entity.js';
import { User } from '../users/users.entity.js';
import { DeliveryStatus, OrderStatus } from './enum/order-types.enum.js';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id: number;
  @ManyToOne((): typeof User => User)
  admin: User;
  @ManyToOne((): typeof User => User)
  client: User;
  @ManyToOne((): typeof User => User)
  deliveryMan: User;
  @ManyToOne((): typeof Product => Product)
  product: Product;
  @Column({ default: 1 })
  quantity?: number;
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  totalPrice: number;
  @Column({
    name: 'order_status',
    type: 'enum',
    enum: OrderStatus,
    default: OrderStatus.IN_PROGRESS,
  })
  orderStatus: OrderStatus;
  @Column({
    name: 'delivery_status',
    type: 'enum',
    enum: DeliveryStatus,
    default: DeliveryStatus.DELIVERING,
  })
  deliveryStatus: DeliveryStatus;
  @CreateDateColumn({ name: 'ordered_at' })
  orderedAt: Date;
}
