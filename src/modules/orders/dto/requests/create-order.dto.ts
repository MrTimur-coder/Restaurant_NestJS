import {
  IsInt,
  IsOptional,
  IsPositive,
} from 'class-validator';

export class CreateOrderDto {
  @IsInt()
  adminId: number;
  @IsInt()
  clientId: number;
  @IsInt()
  deliveryManId: number;
  @IsInt()
  productId: number;
  @IsInt()
  @IsPositive()
  @IsOptional()
  quantity?: number;
}
