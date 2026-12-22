import { ProductCategory } from '../../enum/product-types.enum.js';

export class ProductResponseDto {
  id: number;
  name: string;
  description?: string;
  price: number;
  product_category: ProductCategory;
  image_url?: string;
  is_available?: boolean;
}
