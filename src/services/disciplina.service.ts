import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { DisciplinaRepository } from '../repositories/disciplina.repository';
import { Disciplina } from '../domain/entities/disciplina.entity';
import { CreateDisciplinaDto, UpdateDisciplinaDto } from '../domain/dtos/disciplina.dto';

@Injectable()
export class DisciplinaService {
  constructor(
    private readonly disciplinaRepository: DisciplinaRepository,
    @InjectRepository(Disciplina)
    private readonly typeormRepository: Repository<Disciplina>
  ) {}

  async criar(createDisciplinaDto: CreateDisciplinaDto): Promise<Disciplina> {
    const disciplina = this.typeormRepository.create({
      codigo: createDisciplinaDto.codigo,
      nome: createDisciplinaDto.nome,
      creditos: createDisciplinaDto.creditos
    });

    if (createDisciplinaDto.preRequisitosIds && createDisciplinaDto.preRequisitosIds.length > 0) {
      const preRequisitos = await this.typeormRepository.find({
        where: { id: In(createDisciplinaDto.preRequisitosIds) }
      });
      disciplina.preRequisitos = preRequisitos;
    }

    return this.disciplinaRepository.save(disciplina);
  }

  async atualizar(disciplinaId: string, updateDisciplinaDto: UpdateDisciplinaDto): Promise<Disciplina> {
    const disciplina = await this.disciplinaRepository.findById(disciplinaId);
    
    if (!disciplina) {
      throw new NotFoundException('Disciplina não encontrada');
    }

    if (updateDisciplinaDto.codigo) {
      disciplina.codigo = updateDisciplinaDto.codigo;
    }
    if (updateDisciplinaDto.nome) {
      disciplina.nome = updateDisciplinaDto.nome;
    }
    if (updateDisciplinaDto.creditos) {
      disciplina.creditos = updateDisciplinaDto.creditos;
    }

    if (updateDisciplinaDto.preRequisitosIds !== undefined) {
      if (updateDisciplinaDto.preRequisitosIds.length > 0) {
        const preRequisitos = await this.typeormRepository.find({
          where: { id: In(updateDisciplinaDto.preRequisitosIds) }
        });
        disciplina.preRequisitos = preRequisitos;
      } else {
        disciplina.preRequisitos = [];
      }
    }

    disciplina.updated_at = new Date();
    
    return this.disciplinaRepository.save(disciplina);
  }

  async listar(): Promise<Disciplina[]> {
    return this.disciplinaRepository.findAll();
  }

  async buscar(id: string): Promise<Disciplina> {
    const disciplina = await this.disciplinaRepository.findById(id);
    if (!disciplina) {
      throw new NotFoundException('Disciplina não encontrada');
    }
    return disciplina;
  }

  async deletar(disciplinaId: string): Promise<void> {
    const disciplina = await this.disciplinaRepository.findById(disciplinaId);
    
    if (!disciplina) {
      throw new NotFoundException('Disciplina não encontrada');
    }
    
    disciplina.deleted_at = new Date();
    await this.disciplinaRepository.save(disciplina);
  }
}