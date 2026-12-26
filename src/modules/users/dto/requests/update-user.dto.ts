import { Matches } from "class-validator";

export class UpdateUserDto {
  @Matches(/^[A-Za-z\-` ]+$/, {
    message:
      'Name can contain: (capital and small characters, space, dashes and apostrophes)',
  })
  newName: string;
}
