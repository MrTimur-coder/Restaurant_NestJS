import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import ProductsService from './products.service.js';
import {
  ProductCreateDto,
  ProductResponseDto,
  ProductUpdateDto,
} from './dto/index.js';
import { AuthGuard } from '../../guards/auth.guard.js';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('products')
class ProductsController {
  constructor(private readonly service: ProductsService) {}

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Post()
  async createProductRequest(
    @Body()
    createProductDto: ProductCreateDto,
  ): Promise<ProductResponseDto> {
    return await this.service.createProduct(createProductDto);
  }

  @Get()
  async getAllProductsRequest(): Promise<ProductResponseDto[]> {
    return await this.service.getAllProducts();
  }

  @Get('available')
  async getAllAvailableProductsRequest(): Promise<ProductResponseDto[]> {
    return await this.service.getAllAvailableProducts();
  }

  @Get(':id')
  async getProductByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ProductResponseDto> {
    return await this.service.getProductById(id);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Put('update/:id')
  async updateProductRequest(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProductDto: ProductUpdateDto,
  ): Promise<ProductResponseDto> {
    return await this.service.updateProductById(id, updateProductDto);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Delete('delete/:id')
  async removeProductRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ProductResponseDto> {
    return await this.service.removeProductById(id);
  }
}

export default ProductsController;
