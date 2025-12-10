import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Disciplina } from './disciplina.entity';
import { Professor } from './professor.entity';
import { Matricula } from './matricula.entity';

@Entity('turma')
export class Turma {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 50, unique: true })
  codigo: string;

  @Column({ type: 'uuid' })
  disciplina_id: string;

  @Column({ type: 'uuid' })
  professor_id: string;

  @ManyToOne(() => Disciplina)
  @JoinColumn({ name: 'disciplina_id' })
  disciplina: Disciplina;

  @ManyToOne(() => Professor)
  @JoinColumn({ name: 'professor_id' })
  professor: Professor;

  @OneToMany(() => Matricula, matricula => matricula.turma)
  matriculas: Matricula[];

  @Column({ type: 'int' })
  vagas: number;

  @Column({ type: 'int' })
  dia: number;

  @Column({ type: 'int' })
  turno: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  updated_at: Date;

  @Column({ type: 'timestamp', nullable: true })
  deleted_at: Date;
}