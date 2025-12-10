import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDTO {
  @ApiProperty({
    description: 'Email do usuário',
    example: 'admin@sistema.com',
    type: String
  })

  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'Senha do usuário (mínimo 8 caracteres)',
    example: 'Admin@123',
    minLength: 8,
    type: String
  })

  @IsString()
  @MinLength(8)
  senha: string;
}