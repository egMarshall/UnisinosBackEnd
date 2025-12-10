import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Usuario } from '../domain/entities/usuario.entity';

@Injectable()
export class UsuarioRepository {
  constructor(
    @InjectRepository(Usuario)
    private readonly repository: Repository<Usuario>
  ) {}
 
  async findById(id: string): Promise<Usuario | null> {
    return this.repository.findOne({ 
      where: { id, deleted_at: IsNull() },
      relations: ['roles', 'aluno', 'professor']
    });
  }

  async findByEmail(email: string): Promise<Usuario | null> {
    return this.repository.findOne({ 
      where: { email, deleted_at: IsNull() },
      relations: ['roles']
    });
  }

  async save(usuario: Usuario): Promise<Usuario> {
    return this.repository.save(usuario);
  }
}