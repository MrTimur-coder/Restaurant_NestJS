import { PartialType } from '@nestjs/swagger';
import { ProductCreateDto } from './create-product.dto.js';

export class ProductUpdateDto extends PartialType(ProductCreateDto) {}
