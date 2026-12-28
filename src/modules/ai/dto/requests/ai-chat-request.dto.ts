import { IsNotEmpty, IsString } from 'class-validator';

export class AIChatRequestDto {
  @IsString()
  @IsNotEmpty()
  message: string;
}
