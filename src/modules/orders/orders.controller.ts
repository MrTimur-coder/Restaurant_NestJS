import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseEnumPipe,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import OrdersService from './orders.service.js';
import { CreateOrderDto, OrderResponseDto } from './dto/index.js';
import { DeliveryStatus, OrderStatus } from './enum/order-types.enum.js';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '../../guards/auth.guard.js';

@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('orders')
class OrdersController {
  constructor(private readonly service: OrdersService) {}

  @Post()
  async createOrder(
    @Body() orderCreateDto: CreateOrderDto,
  ): Promise<OrderResponseDto> {
    return await this.service.createOrder(orderCreateDto);
  }

  @Get()
  async getAllOrders(): Promise<OrderResponseDto[]> {
    return await this.service.getAllOrders();
  }

  @Get('customer/:customerId')
  async getOrderByClientId(
    @Param('customerId', ParseIntPipe) customerId: number,
  ): Promise<OrderResponseDto[]> {
    return await this.service.getOrderByClientId(customerId);
  }

  @Get(':id')
  async getOrderById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<OrderResponseDto> {
    return await this.service.getOrderById(id);
  }

  @Patch(':orderId/orderUpdate/:orderStatus')
  async updateOrderStatus(
    @Param('orderId', ParseIntPipe) orderId: number,
    @Param('orderStatus', new ParseEnumPipe(OrderStatus))
    orderStatus: OrderStatus,
  ): Promise<OrderResponseDto> {
    return await this.service.updateOrderStatus(orderId, orderStatus);
  }

  @Patch(':orderId/deliveryUpdate/:deliveryStatus')
  async updateDeliveryStatus(
    @Param('orderId', ParseIntPipe) orderId: number,
    @Param('deliveryStatus', new ParseEnumPipe(DeliveryStatus))
    deliveryStatus: DeliveryStatus,
  ): Promise<OrderResponseDto> {
    return await this.service.updateDeliveryStatus(orderId, deliveryStatus);
  }

  @Delete(':id')
  async deleteOrderByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<OrderResponseDto> {
    return await this.service.removeOrderById(id);
  }
}

export default OrdersController;
