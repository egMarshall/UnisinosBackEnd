import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToMany, JoinTable } from 'typeorm';
import { Turma } from './turma.entity';

@Entity('disciplina')
export class Disciplina {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 20, unique: true })
  codigo: string;

  @Column({ type: 'varchar', length: 255 })
  nome: string;

  @Column({ type: 'int' })
  creditos: number;

  @OneToMany(() => Turma, turma => turma.disciplina)
  turmas: Turma[];

  @ManyToMany(() => Disciplina)
  @JoinTable({
    name: 'pre_requisito',
    joinColumn: { name: 'disciplina_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'prerequisito_id', referencedColumnName: 'id' }
  })
  preRequisitos: Disciplina[];

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  updated_at: Date;

  @Column({ type: 'timestamp', nullable: true })
  deleted_at?: Date;
}