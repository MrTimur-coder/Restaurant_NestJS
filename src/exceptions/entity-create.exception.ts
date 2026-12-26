import { HttpException, HttpStatus } from '@nestjs/common';

export class EntityCreateException extends HttpException {
  constructor(entityTitle: string, fieldTitle: string) {
    super(
      `${entityTitle} create error: this ${fieldTitle} already exist`,
      HttpStatus.BAD_REQUEST,
    );
  }
}
