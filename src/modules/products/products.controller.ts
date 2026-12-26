import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import ProductsService from './products.service.js';
import {
  ProductCreateDto,
  ProductResponseDto,
  ProductUpdateDto,
} from './dto/index.js';

@Controller('products')
class ProductsController {
  constructor(private readonly service: ProductsService) {}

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

  @Put('update/:id')
  async updateProductRequest(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProductDto: ProductUpdateDto,
  ): Promise<ProductResponseDto> {
    return await this.service.updateProductById(id, updateProductDto);
  }

  @Delete('delete/:id')
  async removeProductRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ProductResponseDto> {
    return await this.service.removeProductById(id);
  }
}

export default ProductsController;
