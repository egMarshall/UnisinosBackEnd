import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { MatriculaRepository } from '../repositories/matricula.repository';
import { TurmaRepository } from '../repositories/turma.repository';
import { Matricula, StatusMatricula } from '../domain/entities/matricula.entity';
import { TurmaService } from './turma.service';

@Injectable()
export class MatriculaService {
  constructor(
    private readonly matriculaRepository: MatriculaRepository,
    private readonly turmaRepository: TurmaRepository,
    private readonly turmaService: TurmaService
  ) {}

  async matricular(alunoId: string, turmaId: string): Promise<Matricula> {
    const turma = await this.turmaRepository.findById(turmaId);
    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }

    const matriculasExistentes = await this.matriculaRepository.findByAlunoAndTurma(alunoId, turmaId);
    if (matriculasExistentes.length > 0) {
      throw new BadRequestException('Aluno já matriculado nesta turma');
    }

    const matriculasAtivas = await this.matriculaRepository.findByTurma(turmaId);
    const vagasOcupadas = matriculasAtivas.filter(m => m.status === StatusMatricula.ATIVA).length;

    if (vagasOcupadas >= turma.vagas) {
      throw new BadRequestException('Turma sem vagas disponíveis');
    }

    const novaMatricula = new Matricula();
    novaMatricula.aluno_id = alunoId;
    novaMatricula.turma_id = turmaId;
    novaMatricula.status = StatusMatricula.ATIVA;
    novaMatricula.data = new Date();

    return this.matriculaRepository.save(novaMatricula);
  }

  // Conforme diagrama: +removerMatricula(a: Aluno): List<Matricula>
  async cancelar(alunoId: string, matriculaId: string): Promise<void> {
    const matricula = await this.matriculaRepository.findById(matriculaId);
    
    if (!matricula) {
      throw new NotFoundException('Matrícula não encontrada');
    }

    if (matricula.aluno_id !== alunoId) {
      throw new BadRequestException('Esta matrícula não pertence a este aluno');
    }

    matricula.status = StatusMatricula.CANCELADA;
    await this.matriculaRepository.save(matricula);
  }

  async findMatriculasAtivas(alunoId: string): Promise<Matricula[]> {
    const matriculas = await this.matriculaRepository.findByAluno(alunoId);
    return matriculas.filter(m => m.status === StatusMatricula.ATIVA);
  }

  async listarPorAluno(alunoId: string): Promise<Matricula[]> {
    return this.matriculaRepository.findByAluno(alunoId);
  }
}