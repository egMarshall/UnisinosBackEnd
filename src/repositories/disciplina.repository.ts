import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Disciplina } from '../domain/entities/disciplina.entity';

@Injectable()
export class DisciplinaRepository {
  constructor(
    @InjectRepository(Disciplina)
    private readonly repository: Repository<Disciplina>
  ) {}

  async findById(id: string): Promise<Disciplina | null> {
    return this.repository.findOne({ 
      where: { id, deleted_at: IsNull() },
      relations: ['preRequisitos']
    });
  }

  async save(disciplina: Disciplina): Promise<Disciplina> {
    return this.repository.save(disciplina);
  }

  async findAll(): Promise<Disciplina[]> {
    return this.repository.find({ 
      where: { deleted_at: IsNull() },
      relations: ['preRequisitos']
    });
  }
}