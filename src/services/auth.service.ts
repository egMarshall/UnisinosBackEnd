import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsuarioRepository } from '../repositories/usuario.repository';
import { PasswordHasher } from '../security/password-hasher';
import { JWTProvider } from '../security/jwt-provider';
import { LoginDTO } from '../domain/dtos/login.dto';
import { TokenDTO } from '../domain/dtos/token.dto';
import { Usuario } from '../domain/entities/usuario.entity';
import { Role } from '../domain/entities/role.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly usuarioRepository: UsuarioRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly jwtProvider: JWTProvider
  ) {}

  async autenticar(loginDto: LoginDTO): Promise<TokenDTO> {
    const usuario = await this.usuarioRepository.findByEmail(loginDto.email);
    
    if (!usuario) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const senhaValida = await this.passwordHasher.compare(
      loginDto.senha,
      usuario.senha_hash
    );

    if (!senhaValida) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const roles = usuario.roles.map(role => role.nome);
    
    const token = await this.jwtProvider.sign({
      sub: usuario.id,
      email: usuario.email,
      roles
    });

    return {
      accessToken: token,
      expiresIn: 3600
    };
  }

  async validarToken(usuario: Usuario, role: Role): Promise<void> {
    const hasRole = usuario.roles.some(r => r.id === role.id);
    if (!hasRole) {
      throw new UnauthorizedException('Usuário não possui a permissão necessária');
    }
  }

  async refreshToken(token: string): Promise<TokenDTO> {
    try {
      const payload = await this.jwtProvider.verify(token);
      
      const usuario = await this.usuarioRepository.findById(payload.sub);
      if (!usuario) {
        throw new UnauthorizedException('Usuário não encontrado');
      }

      const roles = usuario.roles.map(role => role.nome);
      const newToken = await this.jwtProvider.sign({
        sub: usuario.id,
        email: usuario.email,
        roles
      });

      return {
        accessToken: newToken,
        expiresIn: 3600
      };
    } catch (error) {
      throw new UnauthorizedException('Token inválido ou expirado');
    }
  }
}