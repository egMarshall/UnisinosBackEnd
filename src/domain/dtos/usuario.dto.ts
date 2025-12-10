import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsEmail, IsString, MinLength, IsArray, IsEnum } from 'class-validator';

export enum TipoUsuario {
  ALUNO = 'ALUNO',
  PROFESSOR = 'PROFESSOR',
  ADMIN = 'ADMIN'
}

export class CreateUsuarioDto {
  @ApiProperty({
    description: 'Nome completo do usuário',
    example: 'João da Silva',
    type: 'string',
    maxLength: 255
  })
  @IsNotEmpty()
  @IsString()
  nome: string;

  @ApiProperty({
    description: 'Email do usuário (deve ser único)',
    example: 'joao.silva@unisinos.br',
    type: 'string',
    maxLength: 255
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'Senha do usuário (mínimo 6 caracteres)',
    example: 'senha123',
    type: 'string',
    minLength: 6
  })
  @IsNotEmpty()
  @IsString()
  @MinLength(6)
  senha: string;

  @ApiProperty({
    description: 'Roles do usuário',
    example: ['ALUNO'],
    type: 'array',
    items: { type: 'string', enum: ['ALUNO', 'PROFESSOR', 'ADMIN'] }
  })
  @IsNotEmpty()
  @IsArray()
  @IsEnum(TipoUsuario, { each: true })
  roles: TipoUsuario[];
}

export class UpdateUsuarioDto {
  @ApiPropertyOptional({
    description: 'Nome completo do usuário',
    example: 'João da Silva Santos',
    type: 'string',
    maxLength: 255
  })
  @IsString()
  nome?: string;

  @ApiPropertyOptional({
    description: 'Email do usuário (deve ser único)',
    example: 'joao.santos@unisinos.br',
    type: 'string',
    maxLength: 255
  })
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({
    description: 'Nova senha do usuário (mínimo 6 caracteres)',
    example: 'novaSenha456',
    type: 'string',
    minLength: 6
  })
  @IsString()
  @MinLength(6)
  senha?: string;

  @ApiPropertyOptional({
    description: 'Roles do usuário',
    example: ['ALUNO', 'PROFESSOR'],
    type: 'array',
    items: { type: 'string', enum: ['ALUNO', 'PROFESSOR', 'ADMIN'] }
  })
  @IsArray()
  @IsEnum(TipoUsuario, { each: true })
  roles?: TipoUsuario[];
}