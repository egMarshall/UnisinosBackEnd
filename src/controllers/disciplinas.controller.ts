import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { JwtAuthGuard } from '../security/guards/jwt-auth.guard';
import { RolesGuard } from '../security/guards/roles.guard';
import { Roles } from '../security/decorators/roles.decorator';
import { DisciplinaService } from '../services/disciplina.service';
import { CreateDisciplinaDto, UpdateDisciplinaDto } from '../domain/dtos/disciplina.dto';

@ApiTags('Disciplinas')
@ApiBearerAuth()
@Controller('api/disciplinas')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DisciplinasController {
  constructor(private readonly disciplinaService: DisciplinaService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas as disciplinas' })
  @ApiResponse({ status: 200, description: 'Lista de disciplinas' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  async listar() {
    return this.disciplinaService.listar();
  }

  @Get(':disciplinaId')
  @ApiOperation({ summary: 'Buscar disciplina por ID' })
  @ApiResponse({ status: 200, description: 'Disciplina encontrada' })
  @ApiResponse({ status: 404, description: 'Disciplina não encontrada' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  async buscar(@Param('disciplinaId') disciplinaId: string) {
    return this.disciplinaService.buscar(disciplinaId);
  }

  @Post()
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Criar nova disciplina (ADMIN)' })
  @ApiResponse({ status: 201, description: 'Disciplina criada' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Sem permissão (requer ADMIN)' })
  @ApiBody({ 
    type: CreateDisciplinaDto,
    examples: {
      'exemplo1': {
        summary: 'Disciplina sem pré-requisitos',
        value: {
          codigo: 'MAT101',
          nome: 'Cálculo I',
          creditos: 4
        }
      },
      'exemplo2': {
        summary: 'Disciplina com pré-requisitos',
        value: {
          codigo: 'MAT201',
          nome: 'Cálculo II',
          creditos: 6,
          preRequisitosIds: ['550e8400-e29b-41d4-a716-446655440000']
        }
      },
      'exemplo3': {
        summary: 'Disciplina de Programação',
        value: {
          codigo: 'INF101',
          nome: 'Introdução à Programação',
          creditos: 4
        }
      }
    }
  })
  async criar(@Body() createDisciplinaDto: CreateDisciplinaDto) {
    return this.disciplinaService.criar(createDisciplinaDto);
  }

  @Put(':disciplinaId')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Atualizar disciplina (ADMIN)' })
  @ApiResponse({ status: 200, description: 'Disciplina atualizada' })
  @ApiResponse({ status: 404, description: 'Disciplina não encontrada' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Sem permissão (requer ADMIN)' })
  @ApiBody({ 
    type: UpdateDisciplinaDto,
    examples: {
      'exemplo1': {
        summary: 'Alterar número de créditos',
        value: {
          creditos: 6
        }
      },
      'exemplo2': {
        summary: 'Alterar nome e código',
        value: {
          codigo: 'MAT102',
          nome: 'Cálculo Diferencial e Integral I'
        }
      },
      'exemplo3': {
        summary: 'Adicionar pré-requisitos',
        value: {
          preRequisitosIds: ['550e8400-e29b-41d4-a716-446655440000', '550e8400-e29b-41d4-a716-446655440001']
        }
      }
    }
  })
  async atualizar(@Param('disciplinaId') disciplinaId: string, @Body() updateDisciplinaDto: UpdateDisciplinaDto) {
    return this.disciplinaService.atualizar(disciplinaId, updateDisciplinaDto);
  }

  @Delete(':disciplinaId')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Deletar disciplina (ADMIN)' })
  @ApiResponse({ status: 200, description: 'Disciplina deletada' })
  @ApiResponse({ status: 404, description: 'Disciplina não encontrada' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Sem permissão (requer ADMIN)' })
  async deletar(@Param('disciplinaId') disciplinaId: string) {
    return this.disciplinaService.deletar(disciplinaId);
  }
}