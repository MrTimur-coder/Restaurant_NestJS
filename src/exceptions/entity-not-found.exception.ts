import { HttpException, HttpStatus } from '@nestjs/common';

export class EntityNotFoundException extends HttpException {
  constructor(entityTitle: string, id?: number) {
    if (id) {
      super(
        `${entityTitle} with id ${id} is not found!`,
        HttpStatus.BAD_REQUEST,
      );
    } else {
      super(
        `There is no single ${entityTitle} in the DB!`,
        HttpStatus.NOT_FOUND,
      );
    }
  }
}
