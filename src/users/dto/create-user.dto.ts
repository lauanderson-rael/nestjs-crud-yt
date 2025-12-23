import { IsEmail, IsString, MaxLength } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'O nome deve ser uma string.' })
  @MaxLength(150, { message: 'O nome deve ter no máximo 150 caracteres.' })
  name: string;

  @IsEmail({}, { message: 'Email inválido!' })
  email: string;
}
