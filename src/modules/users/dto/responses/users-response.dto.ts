import { UserRole } from '../../enum/user-roles.enum.js';

export class UsersResponseDto {
  id: number;
  name: string;
  email: string;
  userType: UserRole;
  createdAt: Date;
}
