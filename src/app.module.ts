import { JwtConfigModule } from './utils/jwt.js';
import { Module } from '@nestjs/common';
import { DBModule } from './utils/db.js';
import { UsersModule } from './modules/users/users.module.js';
import { ProductsModule } from './modules/products/products.module.js';
import { OrdersModule } from './modules/orders/orders.module.js';
import { AIModule } from './modules/ai/ai.module.js';

@Module({
  imports: [
    DBModule,
    JwtConfigModule,
    AIModule,
    UsersModule,
    ProductsModule,
    OrdersModule,
  ],
})
export class AppModule {}
