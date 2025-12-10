import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { JwtAuthGuard } from '../security/guards/jwt-auth.guard';
import { RolesGuard } from '../security/guards/roles.guard';
import { Roles } from '../security/decorators/roles.decorator';
import { UsuarioService } from '../services/usuario.service';
import { CreateUsuarioDto, UpdateUsuarioDto } from '../domain/dtos/usuario.dto';

@ApiTags('Usuários')
@ApiBearerAuth()
@Controller('api/usuarios')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
export class UsuariosController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @Get(':usuarioId')
  @ApiOperation({ summary: 'Buscar usuário por ID' })
  @ApiResponse({ status: 200, description: 'Usuário encontrado' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Sem permissão (requer ADMIN)' })
  async buscar(@Param('usuarioId') usuarioId: string) {
    return this.usuarioService.buscar(usuarioId);
  }

  @Post()
  @ApiOperation({ summary: 'Criar novo usuário' })
  @ApiResponse({ status: 201, description: 'Usuário criado com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Sem permissão (requer ADMIN)' })
  @ApiBody({ 
    type: CreateUsuarioDto,
    examples: {
      'exemplo1': {
        summary: 'Criar Aluno',
        value: {
          nome: 'Maria Silva',
          email: 'maria.silva@unisinos.br',
          senha: 'senha123',
          roles: ['ALUNO']
        }
      },
      'exemplo2': {
        summary: 'Criar Professor',
        value: {
          nome: 'Dr. João Santos',
          email: 'joao.santos@unisinos.br',
          senha: 'senha456',
          roles: ['PROFESSOR']
        }
      },
      'exemplo3': {
        summary: 'Criar Administrador',
        value: {
          nome: 'Admin Sistema',
          email: 'admin@unisinos.br',
          senha: 'admin123',
          roles: ['ADMIN']
        }
      },
      'exemplo4': {
        summary: 'Criar usuário com múltiplas roles',
        value: {
          nome: 'Carlos Oliveira',
          email: 'carlos.oliveira@unisinos.br',
          senha: 'senha789',
          roles: ['ALUNO', 'PROFESSOR']
        }
      }
    }
  })
  async criar(@Body() createUsuarioDto: CreateUsuarioDto) {
    return this.usuarioService.criar(createUsuarioDto);
  }

  @Put(':usuarioId')
  @ApiOperation({ summary: 'Atualizar usuário' })
  @ApiResponse({ status: 200, description: 'Usuário atualizado' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Sem permissão (requer ADMIN)' })
  @ApiBody({ 
    type: UpdateUsuarioDto,
    examples: {
      'exemplo1': {
        summary: 'Alterar nome',
        value: {
          nome: 'Maria Silva Santos'
        }
      },
      'exemplo2': {
        summary: 'Alterar email e senha',
        value: {
          email: 'maria.santos@unisinos.br',
          senha: 'novaSenha123'
        }
      },
      'exemplo3': {
        summary: 'Adicionar role de Professor',
        value: {
          roles: ['ALUNO', 'PROFESSOR']
        }
      }
    }
  })
  async atualizar(@Param('usuarioId') usuarioId: string, @Body() updateUsuarioDto: UpdateUsuarioDto) {
    return this.usuarioService.atualizar(usuarioId, updateUsuarioDto);
  }

  @Delete(':usuarioId')
  @ApiOperation({ summary: 'Deletar usuário' })
  @ApiResponse({ status: 200, description: 'Usuário deletado' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Sem permissão (requer ADMIN)' })
  async deletar(@Param('usuarioId') usuarioId: string) {
    return this.usuarioService.deletar(usuarioId);
  }
}