import { HttpException } from '@nestjs/common';
import { UserRole } from '../modules/users/enum/user-roles.enum.js';

export class RoleMismatchException extends HttpException {
  constructor(entityTitle: string, roleType: UserRole, userRoleFromDB: UserRole) {
    super(
      `${entityTitle} error: ${roleType} can't be ${userRoleFromDB} during order creation`,
      400,
    );
  }
}