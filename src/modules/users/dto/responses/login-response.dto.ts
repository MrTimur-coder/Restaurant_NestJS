import { UsersResponseDto } from "./users-response.dto.js";

export class LoginResponseDto {
  accessToken: string;
  user: UsersResponseDto;
}
