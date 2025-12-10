import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { UsuarioRepository } from '../repositories/usuario.repository';
import { Usuario } from '../domain/entities/usuario.entity';
import { Role } from '../domain/entities/role.entity';
import { Aluno } from '../domain/entities/aluno.entity';
import { Professor } from '../domain/entities/professor.entity';
import { PasswordHasher } from '../security/password-hasher';
import { CreateUsuarioDto, TipoUsuario, UpdateUsuarioDto } from '../domain/dtos/usuario.dto';

@Injectable()
export class UsuarioService {
  constructor(
    private readonly usuarioRepository: UsuarioRepository,
    @InjectRepository(Usuario)
    private readonly typeormRepository: Repository<Usuario>,
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
    @InjectRepository(Aluno)
    private readonly alunoRepository: Repository<Aluno>,
    @InjectRepository(Professor)
    private readonly professorRepository: Repository<Professor>,
    private readonly passwordHasher: PasswordHasher
  ) {}

  async criar(createUsuarioDto: CreateUsuarioDto): Promise<Usuario> {
    const existe = await this.usuarioRepository.findByEmail(createUsuarioDto.email);
    if (existe) {
      throw new ConflictException('Email já cadastrado');
    }

    const roles = await this.roleRepository.find({
      where: { nome: In(createUsuarioDto.roles) }
    });

    if (roles.length !== createUsuarioDto.roles.length) {
      throw new NotFoundException('Uma ou mais roles não encontradas');
    }

    const usuario = this.typeormRepository.create({
      nome: createUsuarioDto.nome,
      email: createUsuarioDto.email,
      senha_hash: await this.passwordHasher.hash(createUsuarioDto.senha),
      roles: roles
    });

    const usuarioSalvo = await this.usuarioRepository.save(usuario);

    if (createUsuarioDto.roles.includes(TipoUsuario.ALUNO)) {
      const aluno = this.alunoRepository.create({
        id: usuarioSalvo.id,
        ra: this.gerarRA() 
      });
      await this.alunoRepository.save(aluno);
    }

    if (createUsuarioDto.roles.includes(TipoUsuario.PROFESSOR)) {
      const professor = this.professorRepository.create({
        id: usuarioSalvo.id,
        siape: this.gerarSIAPE() 
      });
      await this.professorRepository.save(professor);
    }

    return usuarioSalvo;
  }

  async atualizar(usuarioId: string, updateUsuarioDto: UpdateUsuarioDto): Promise<Usuario> {
    const usuario = await this.usuarioRepository.findById(usuarioId);
    
    if (!usuario) {
      throw new NotFoundException('Usuário não encontrado');
    }

    if (updateUsuarioDto.email && updateUsuarioDto.email !== usuario.email) {
      const emailEmUso = await this.usuarioRepository.findByEmail(updateUsuarioDto.email);
      if (emailEmUso) {
        throw new ConflictException('Email já cadastrado');
      }
      usuario.email = updateUsuarioDto.email;
    }

    if (updateUsuarioDto.nome) {
      usuario.nome = updateUsuarioDto.nome;
    }

    if (updateUsuarioDto.senha) {
      usuario.senha_hash = await this.passwordHasher.hash(updateUsuarioDto.senha);
    }

    if (updateUsuarioDto.roles) {
      const roles = await this.roleRepository.find({
        where: { nome: In(updateUsuarioDto.roles) }
      });

      if (roles.length !== updateUsuarioDto.roles.length) {
        throw new NotFoundException('Uma ou mais roles não encontradas');
      }

      usuario.roles = roles;

      const temAlunoRole = updateUsuarioDto.roles.includes(TipoUsuario.ALUNO);

      const temProfessorRole = updateUsuarioDto.roles.includes(TipoUsuario.PROFESSOR);

      if (temAlunoRole && !usuario.aluno) {
        const aluno = this.alunoRepository.create({
          id: usuarioId,
          ra: this.gerarRA()
        });
        await this.alunoRepository.save(aluno);
      }

      if (temProfessorRole && !usuario.professor) {
        const professor = this.professorRepository.create({
          id: usuarioId,
          siape: this.gerarSIAPE()
        });
        await this.professorRepository.save(professor);
      }
    }

    usuario.updated_at = new Date();
    
    return this.usuarioRepository.save(usuario);
  }

  async buscar(usuarioId: string): Promise<Usuario> {
    const usuario = await this.usuarioRepository.findById(usuarioId);
    if (!usuario) {
      throw new NotFoundException('Usuário não encontrado');
    }
    return usuario;
  }

  async deletar(usuarioId: string): Promise<void> {
    const usuario = await this.usuarioRepository.findById(usuarioId);
    
    if (!usuario) {
      throw new NotFoundException('Usuário não encontrado');
    }
    
    usuario.deleted_at = new Date();
    await this.usuarioRepository.save(usuario);
  }

  private gerarRA(): string {
    return `RA${Date.now()}${Math.floor(Math.random() * 1000)}`;
  }

  private gerarSIAPE(): string {
    return `SIAPE${Date.now()}${Math.floor(Math.random() * 1000)}`;
  }

  async atribuirRole(usuario: Usuario, role: Role): Promise<void> {
    if (!usuario.roles) {
      usuario.roles = [];
    }
    
    const jaTemRole = usuario.roles.some(r => r.id === role.id);

    if (!jaTemRole) {
      usuario.roles.push(role);
      await this.usuarioRepository.save(usuario);
    }
  }
}