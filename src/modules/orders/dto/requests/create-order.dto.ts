import {
  IsInt,
  IsOptional,
  IsPositive,
} from 'class-validator';

export class CreateOrderDto {
  @IsInt()
  customerId: number;
  @IsInt()
  productId: number;
  @IsInt()
  @IsPositive()
  @IsOptional()
  quantity?: number;
}
