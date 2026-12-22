import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ProductCategory } from './enum/product-types.enum.js';

@Entity()
class Product {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  name: string;
  @Column({ nullable: true })
  description?: string;
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;
  @Column({ type: 'enum', enum: ProductCategory })
  product_category: ProductCategory;
  @Column({ nullable: true })
  image_url?: string;
  @Column({ default: true })
  is_available?: boolean;
}

export { Product };
