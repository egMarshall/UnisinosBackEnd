import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Aluno } from './aluno.entity';
import { Turma } from './turma.entity';

export enum StatusMatricula {
  ATIVA = 'ATIVA',
  CANCELADA = 'CANCELADA',
  CONCLUIDA = 'CONCLUIDA'
}

@Entity('matricula')
export class Matricula {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  aluno_id: string;

  @Column({ type: 'uuid' })
  turma_id: string;

  @ManyToOne(() => Aluno, aluno => aluno.matriculas)
  @JoinColumn({ name: 'aluno_id' })
  aluno: Aluno;

  @ManyToOne(() => Turma, turma => turma.matriculas)
  @JoinColumn({ name: 'turma_id' })
  turma: Turma;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  data: Date;

  @Column({
    type: 'varchar',
    length: 20,
    default: StatusMatricula.ATIVA
  })
  status: StatusMatricula;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  updated_at: Date;
}