import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Turma } from '../domain/entities/turma.entity';

@Injectable()
export class TurmaRepository {
  constructor(
    @InjectRepository(Turma)
    private readonly repository: Repository<Turma>
  ) {}

  async findById(id: string): Promise<Turma | null> {
    return this.repository.findOne({
      where: { id, deleted_at: IsNull() },
      relations: ['disciplina', 'professor', 'professor.usuario']
    });
  }

  async save(turma: Turma): Promise<Turma> {
    return this.repository.save(turma);
  }

  async findAll(): Promise<Turma[]> {
    return this.repository.find({
      where: { deleted_at: IsNull() },
      relations: ['disciplina', 'professor']
    });
  }
}