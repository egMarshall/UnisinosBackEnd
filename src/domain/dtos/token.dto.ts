import { ApiProperty } from '@nestjs/swagger';

export class TokenDTO {
  @ApiProperty({
    description: 'Token JWT de acesso',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI1NTBlODQwMC1lMjliLTQxZDQtYTcxNi00NDY2NTU0NDAwMDAiLCJlbWFpbCI6ImFkbWluQHNpc3RlbWEuY29tIiwicm9sZXMiOlsiQURNSU4iXSwiaWF0IjoxNjMwMDAwMDAwLCJleHAiOjE2MzAwMDM2MDB9.signature'
  })
  accessToken: string;

  @ApiProperty({
    description: 'Tempo de expiração em segundos',
    example: 3600
  })
  expiresIn: number;
}