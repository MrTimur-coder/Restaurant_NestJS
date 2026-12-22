import { IsEmail, IsStrongPassword, Matches } from 'class-validator';

export class CreateUserDto {
  @Matches(/^[A-Za-z\-` ]+$/, {
    message:
      'Name can contain: (capital and small characters, space, dashes and apostrophes)',
  })
  name: string;
  @IsEmail()
  email: string;
  @IsStrongPassword()
  @Matches(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).+$/, {
    message:
      'Password should contain at least one digit, one capital letter and one small letter',
  })
  password: string;
}
