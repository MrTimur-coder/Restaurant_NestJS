import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

const swaggerConfig = new DocumentBuilder()
  .setTitle('Urban Crave Restaurant API')
  .setDescription('Backend API for making orders from online Restaurant')
  .setVersion('1.0')
  .addBearerAuth()
  .build();

export const setUpSwaggerModule = (app: INestApplication) => {
  const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('restaurant-swagger', app, swaggerDocument);
};
