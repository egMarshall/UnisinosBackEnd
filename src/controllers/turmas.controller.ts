import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { JwtAuthGuard } from '../security/guards/jwt-auth.guard';
import { RolesGuard } from '../security/guards/roles.guard';
import { Roles } from '../security/decorators/roles.decorator';
import { TurmaService } from '../services/turma.service';
import { CreateTurmaDto, UpdateTurmaDto } from '../domain/dtos/turma.dto';

@ApiTags('Turmas')
@ApiBearerAuth()
@Controller('api/turmas')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TurmasController {
  constructor(private readonly turmaService: TurmaService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas as turmas' })
  @ApiResponse({ status: 200, description: 'Lista de turmas' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  async listar() {
    return this.turmaService.listar();
  }

  @Get(':turmaId')
  @ApiOperation({ summary: 'Buscar turma por ID' })
  @ApiResponse({ status: 200, description: 'Turma encontrada' })
  @ApiResponse({ status: 404, description: 'Turma não encontrada' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  async buscar(@Param('turmaId') turmaId: string) {
    return this.turmaService.findById(turmaId);
  }

  @Post()
  @Roles('ADMIN', 'PROFESSOR')
  @ApiOperation({ 
    summary: 'Criar nova turma (ADMIN/PROFESSOR)',
    description: 'O código da turma será gerado automaticamente baseado no dia e turno. Exemplo: Segunda-feira tarde = código 22'
  })
  @ApiResponse({ status: 201, description: 'Turma criada' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Sem permissão (requer ADMIN ou PROFESSOR)' })
  @ApiBody({ 
    type: CreateTurmaDto,
    examples: {
      'exemplo1': {
        summary: 'Turma de Segunda-feira Tarde',
        description: 'Turma que ocorre na segunda-feira no período da tarde (código será 22)',
        value: {
          disciplina_id: '550e8400-e29b-41d4-a716-446655440000',
          professor_id: '550e8400-e29b-41d4-a716-446655440001',
          vagas: 30,
          dia: 2,
          turno: 2
        }
      },
      'exemplo2': {
        summary: 'Turma de Quarta-feira Noite',
        description: 'Turma que ocorre na quarta-feira no período da noite (código será 43)',
        value: {
          disciplina_id: '550e8400-e29b-41d4-a716-446655440002',
          professor_id: '550e8400-e29b-41d4-a716-446655440003',
          vagas: 40,
          dia: 4,
          turno: 3
        }
      },
      'exemplo3': {
        summary: 'Turma de Sexta-feira Manhã',
        description: 'Turma que ocorre na sexta-feira no período da manhã (código será 61)',
        value: {
          disciplina_id: '550e8400-e29b-41d4-a716-446655440004',
          professor_id: '550e8400-e29b-41d4-a716-446655440005',
          vagas: 25,
          dia: 6,
          turno: 1
        }
      }
    }
  })
  async criar(@Body() createTurmaDto: CreateTurmaDto) {
    return this.turmaService.criar(createTurmaDto);
  }

  @Put(':turmaId')
  @Roles('ADMIN', 'PROFESSOR')
  @ApiOperation({ 
    summary: 'Atualizar turma (ADMIN/PROFESSOR)',
    description: 'Atualiza os dados de uma turma. Se dia ou turno forem alterados, o código será regenerado.'
  })
  @ApiResponse({ status: 200, description: 'Turma atualizada' })
  @ApiResponse({ status: 404, description: 'Turma não encontrada' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Sem permissão (requer ADMIN ou PROFESSOR)' })
  @ApiBody({ 
    type: UpdateTurmaDto,
    examples: {
      'exemplo1': {
        summary: 'Alterar número de vagas',
        value: {
          vagas: 35
        }
      },
      'exemplo2': {
        summary: 'Alterar dia e turno',
        description: 'Alterando para Terça-feira Manhã (código será 31)',
        value: {
          dia: 3,
          turno: 1
        }
      },
      'exemplo3': {
        summary: 'Alterar professor e vagas',
        value: {
          professor_id: '550e8400-e29b-41d4-a716-446655440010',
          vagas: 40
        }
      }
    }
  })
  async atualizar(@Param('turmaId') turmaId: string, @Body() updateTurmaDto: UpdateTurmaDto) {
    return this.turmaService.atualizar(turmaId, updateTurmaDto);
  }

  @Delete(':turmaId')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Deletar turma (ADMIN)' })
  @ApiResponse({ status: 200, description: 'Turma deletada' })
  @ApiResponse({ status: 404, description: 'Turma não encontrada' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Sem permissão (requer ADMIN)' })
  async deletar(@Param('turmaId') turmaId: string) {
    await this.turmaService.deletar(turmaId);
    return { message: 'Turma deletada' };
  }
}