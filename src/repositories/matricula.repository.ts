import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Matricula } from '../domain/entities/matricula.entity';

@Injectable()
export class MatriculaRepository {
  constructor(
    @InjectRepository(Matricula)
    private readonly repository: Repository<Matricula>
  ) {}

  async findById(id: string): Promise<Matricula | null> {
    return this.repository.findOne({ 
      where: { id },
      relations: ['aluno', 'aluno.usuario', 'turma', 'turma.disciplina']
    });
  }

  async save(matricula: Matricula): Promise<Matricula> {
    return this.repository.save(matricula);
  }

  async findByAluno(alunoId: string): Promise<Matricula[]> {
    return this.repository.find({ 
      where: { aluno_id: alunoId },
      relations: ['turma', 'turma.disciplina', 'turma.professor', 'turma.professor.usuario']
    });
  }

  async findByAlunoAndTurma(alunoId: string, turmaId: string): Promise<Matricula[]> {
    return this.repository.find({
      where: { 
        aluno_id: alunoId, 
        turma_id: turmaId 
      }
    });
  }

  async findByTurma(turmaId: string): Promise<Matricula[]> {
    return this.repository.find({ 
      where: { turma_id: turmaId },
      relations: ['aluno', 'aluno.usuario']
    });
  }
}