import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TurmaRepository } from '../repositories/turma.repository';
import { Turma } from '../domain/entities/turma.entity';
import { CreateTurmaDto, UpdateTurmaDto } from '../domain/dtos/turma.dto';

@Injectable()
export class TurmaService {
  constructor(
    private readonly turmaRepository: TurmaRepository,
    @InjectRepository(Turma)
    private readonly typeormRepository: Repository<Turma>
  ) {}

  async criar(createTurmaDto: CreateTurmaDto): Promise<Turma> {
    // Gera o código baseado no dia e turno
    // Dia: 2-6 (segunda a sexta), Turno: 1-3 (manhã, tarde, noite)
    const codigo = `${createTurmaDto.dia}${createTurmaDto.turno}`;
    
    const turma = this.typeormRepository.create({
      ...createTurmaDto,
      codigo
    });
    
    return this.turmaRepository.save(turma);
  }

  async atualizar(turmaId: string, updateTurmaDto: UpdateTurmaDto): Promise<Turma> {
    const turma = await this.turmaRepository.findById(turmaId);
    
    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }
    
    if (updateTurmaDto.dia || updateTurmaDto.turno) {
      const dia = updateTurmaDto.dia || turma.dia;
      const turno = updateTurmaDto.turno || turma.turno;
      turma.codigo = `${dia}${turno}`;
    }
    
    Object.assign(turma, updateTurmaDto);
    turma.updated_at = new Date();
    
    return this.turmaRepository.save(turma);
  }

  async listar(): Promise<Turma[]> {
    return this.turmaRepository.findAll();
  }

  async findById(id: string): Promise<Turma> {
    const turma = await this.turmaRepository.findById(id);
    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }
    return turma;
  }

  async deletar(turmaId: string): Promise<void> {
    const turma = await this.turmaRepository.findById(turmaId);
    
    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }
    
    turma.deleted_at = new Date();
    await this.turmaRepository.save(turma);
  }
}