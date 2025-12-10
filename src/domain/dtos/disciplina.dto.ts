import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, IsArray, IsUUID, Min } from 'class-validator';

export class CreateDisciplinaDto {
  @ApiProperty({
    description: 'Código único da disciplina',
    example: 'MAT101',
    type: 'string',
    maxLength: 20
  })
  @IsNotEmpty()
  @IsString()
  codigo: string;

  @ApiProperty({
    description: 'Nome da disciplina',
    example: 'Cálculo I',
    type: 'string',
    maxLength: 255
  })
  @IsNotEmpty()
  @IsString()
  nome: string;

  @ApiProperty({
    description: 'Número de créditos da disciplina',
    example: 4,
    type: 'number',
    minimum: 1
  })
  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  creditos: number;

  @ApiPropertyOptional({
    description: 'IDs das disciplinas pré-requisitos',
    example: ['550e8400-e29b-41d4-a716-446655440000'],
    type: 'array',
    items: { type: 'string', format: 'uuid' }
  })
  @IsArray()
  @IsUUID('4', { each: true })
  preRequisitosIds?: string[];
}

export class UpdateDisciplinaDto {
  @ApiPropertyOptional({
    description: 'Código único da disciplina',
    example: 'MAT102',
    type: 'string',
    maxLength: 20
  })
  @IsString()
  codigo?: string;

  @ApiPropertyOptional({
    description: 'Nome da disciplina',
    example: 'Cálculo II',
    type: 'string',
    maxLength: 255
  })
  @IsString()
  nome?: string;

  @ApiPropertyOptional({
    description: 'Número de créditos da disciplina',
    example: 6,
    type: 'number',
    minimum: 1
  })
  @IsNumber()
  @Min(1)
  creditos?: number;

  @ApiPropertyOptional({
    description: 'IDs das disciplinas pré-requisitos',
    example: ['550e8400-e29b-41d4-a716-446655440000', '550e8400-e29b-41d4-a716-446655440001'],
    type: 'array',
    items: { type: 'string', format: 'uuid' }
  })
  @IsArray()
  @IsUUID('4', { each: true })
  preRequisitosIds?: string[];
}