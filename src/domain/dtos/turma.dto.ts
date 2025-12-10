import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, IsUUID, Min, Max } from 'class-validator';

export class CreateTurmaDto {
  @ApiProperty({
    description: 'ID da disciplina',
    example: '550e8400-e29b-41d4-a716-446655440000',
    type: 'string',
    format: 'uuid'
  })
  @IsNotEmpty()
  @IsUUID()
  disciplina_id: string;

  @ApiProperty({
    description: 'ID do professor',
    example: '550e8400-e29b-41d4-a716-446655440001',
    type: 'string',
    format: 'uuid'
  })
  @IsNotEmpty()
  @IsUUID()
  professor_id: string;

  @ApiProperty({
    description: 'Número de vagas disponíveis',
    example: 30,
    type: 'number',
    minimum: 1
  })
  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  vagas: number;

  @ApiProperty({
    description: 'Dia da semana (2=Segunda, 3=Terça, 4=Quarta, 5=Quinta, 6=Sexta)',
    example: 2,
    type: 'number',
    minimum: 2,
    maximum: 6
  })
  @IsNotEmpty()
  @IsNumber()
  @Min(2)
  @Max(6)
  dia: number;

  @ApiProperty({
    description: 'Turno (1=Manhã, 2=Tarde, 3=Noite)',
    example: 2,
    type: 'number',
    minimum: 1,
    maximum: 3
  })
  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  @Max(3)
  turno: number;
}

export class UpdateTurmaDto {
  @ApiPropertyOptional({
    description: 'ID da disciplina',
    example: '550e8400-e29b-41d4-a716-446655440000',
    type: 'string',
    format: 'uuid'
  })
  @IsUUID()
  disciplina_id?: string;

  @ApiPropertyOptional({
    description: 'ID do professor',
    example: '550e8400-e29b-41d4-a716-446655440001',
    type: 'string',
    format: 'uuid'
  })
  @IsUUID()
  professor_id?: string;

  @ApiPropertyOptional({
    description: 'Número de vagas disponíveis',
    example: 35,
    type: 'number',
    minimum: 1
  })
  @IsNumber()
  @Min(1)
  vagas?: number;

  @ApiPropertyOptional({
    description: 'Dia da semana (2=Segunda, 3=Terça, 4=Quarta, 5=Quinta, 6=Sexta)',
    example: 3,
    type: 'number',
    minimum: 2,
    maximum: 6
  })
  @IsNumber()
  @Min(2)
  @Max(6)
  dia?: number;

  @ApiPropertyOptional({
    description: 'Turno (1=Manhã, 2=Tarde, 3=Noite)',
    example: 1,
    type: 'number',
    minimum: 1,
    maximum: 3
  })
  @IsNumber()
  @Min(1)
  @Max(3)
  turno?: number;
}