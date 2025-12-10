import { Controller, Post, Get, Delete, Param, Body, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { JwtAuthGuard } from '../security/guards/jwt-auth.guard';
import { RolesGuard } from '../security/guards/roles.guard';
import { Roles } from '../security/decorators/roles.decorator';
import { CurrentUser } from '../security/decorators/current-user.decorator';
import { MatriculaService } from '../services/matricula.service';

@ApiTags('Matrículas')
@ApiBearerAuth()
@Controller('api/matriculas')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ALUNO')
export class MatriculasController {
  constructor(private readonly matriculaService: MatriculaService) {}

  @Get()
  @ApiOperation({ summary: 'Listar minhas matrículas (ALUNO)' })
  @ApiResponse({ status: 200, description: 'Lista de matrículas do aluno autenticado' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Sem permissão (requer ALUNO)' })
  async getMinhasMatriculas(@CurrentUser() user: any) {
    return this.matriculaService.listarPorAluno(user.userId);
  }

  @Get(':matriculaId')
  @ApiOperation({ summary: 'Buscar matrícula por ID (ALUNO)' })
  @ApiResponse({ status: 200, description: 'Matrícula encontrada' })
  @ApiResponse({ status: 404, description: 'Matrícula não encontrada' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Sem permissão (requer ALUNO)' })
  async buscar(@Param('matriculaId') matriculaId: string) {
    return { message: 'Buscar matrícula' };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Realizar matrícula em uma turma (ALUNO)' })
  @ApiResponse({ status: 201, description: 'Matrícula realizada com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos ou turma sem vagas' })
  @ApiResponse({ status: 404, description: 'Turma não encontrada' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Sem permissão (requer ALUNO)' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        turmaId: {
          type: 'string',
          format: 'uuid',
          example: '550e8400-e29b-41d4-a716-446655440000',
          description: 'ID da turma para matrícula'
        }
      }
    }
  })
  async matricular(
    @CurrentUser() user: any,
    @Body('turmaId') turmaId: string
  ) {
    return this.matriculaService.matricular(user.userId, turmaId);
  }

  @Delete(':matriculaId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Cancelar matrícula (ALUNO)' })
  @ApiResponse({ status: 204, description: 'Matrícula cancelada' })
  @ApiResponse({ status: 404, description: 'Matrícula não encontrada' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Sem permissão (requer ALUNO)' })
  async cancelar(
    @CurrentUser() user: any,
    @Param('matriculaId') matriculaId: string
  ) {
    return this.matriculaService.cancelar(user.userId, matriculaId);
  }
}