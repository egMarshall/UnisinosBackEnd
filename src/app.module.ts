import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { getDatabaseConfig } from './config/database.config';

// Entities
import { Usuario } from './domain/entities/usuario.entity';
import { Role } from './domain/entities/role.entity';
import { Aluno } from './domain/entities/aluno.entity';
import { Professor } from './domain/entities/professor.entity';
import { Disciplina } from './domain/entities/disciplina.entity';
import { Turma } from './domain/entities/turma.entity';
import { Matricula } from './domain/entities/matricula.entity';

// Controllers
import { AuthController } from './controllers/auth.controller';
import { UsuariosController } from './controllers/usuarios.controller';
import { DisciplinasController } from './controllers/disciplinas.controller';
import { TurmasController } from './controllers/turmas.controller';
import { MatriculasController } from './controllers/matriculas.controller';

// Services
import { AuthService } from './services/auth.service';
import { UsuarioService } from './services/usuario.service';
import { DisciplinaService } from './services/disciplina.service';
import { TurmaService } from './services/turma.service';
import { MatriculaService } from './services/matricula.service';

// Repositories
import { UsuarioRepository } from './repositories/usuario.repository';
import { DisciplinaRepository } from './repositories/disciplina.repository';
import { TurmaRepository } from './repositories/turma.repository';
import { MatriculaRepository } from './repositories/matricula.repository';

// Security
import { JwtStrategy } from './security/strategies/jwt.strategy';
import { PasswordHasher } from './security/password-hasher';
import { JWTProvider } from './security/jwt-provider';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: getDatabaseConfig,
    }),
    TypeOrmModule.forFeature([
      Usuario,
      Role,
      Aluno,
      Professor,
      Disciplina,
      Turma,
      Matricula,
    ]),
    PassportModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.getOrThrow<string>('JWT_SECRET'),
        signOptions: { 
          expiresIn: configService.get('JWT_EXPIRATION', '1h')
        },
      }),
    }),
  ],
  controllers: [
    AuthController,
    UsuariosController,
    DisciplinasController,
    TurmasController,
    MatriculasController,
  ],
  providers: [
    // Services
    AuthService,
    UsuarioService,
    DisciplinaService,
    TurmaService,
    MatriculaService,
    
    // Repositories
    UsuarioRepository,
    DisciplinaRepository,
    TurmaRepository,
    MatriculaRepository,
    
    // Security
    JwtStrategy,
    PasswordHasher,
    JWTProvider,
  ],
})
export class AppModule {}