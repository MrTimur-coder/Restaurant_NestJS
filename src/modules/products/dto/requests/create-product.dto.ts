import {
  IsBoolean,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
} from 'class-validator';
import { ProductCategory } from '../../enum/product-types.enum.js';

export class ProductCreateDto {
  @IsString()
  @Matches(/^[A-Za-z\d\-` ]+$/, {
    message:
      'Password should contain only one digit, one capital letter and one small letter',
  })
  name: string;
  @IsString()
  @IsOptional()
  description?: string;
  @IsNumber()
  price: number;
  @IsEnum(ProductCategory)
  product_category: ProductCategory;
  @IsString()
  @IsOptional()
  image_url?: string;
  @IsBoolean()
  @IsOptional()
  is_available?: boolean;
}
