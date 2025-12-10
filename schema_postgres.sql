-- Extensão para UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tabela: Usuario
CREATE TABLE IF NOT EXISTS usuario (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL
);

CREATE INDEX IF NOT EXISTS idx_usuario_email ON usuario(email);

-- Tabela: Role
CREATE TABLE IF NOT EXISTS role (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela: UsuarioRole
CREATE TABLE IF NOT EXISTS usuario_role (
    usuario_id UUID NOT NULL,
    role_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (usuario_id, role_id),
    FOREIGN KEY (usuario_id) REFERENCES usuario(id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES role(id) ON DELETE CASCADE
);

-- Tabela: Professor
CREATE TABLE IF NOT EXISTS professor (
    id UUID PRIMARY KEY,
    siape VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id) REFERENCES usuario(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_professor_siape ON professor(siape);

-- Tabela: Aluno
CREATE TABLE IF NOT EXISTS aluno (
    id UUID PRIMARY KEY,
    ra VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id) REFERENCES usuario(id) ON DELETE CASCADE
);

CREATE INDEX  IF NOT EXISTS idx_aluno_ra ON aluno(ra);

-- Tabela: Disciplina
CREATE TABLE  IF NOT EXISTS disciplina (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    codigo VARCHAR(20) NOT NULL UNIQUE,
    nome VARCHAR(255) NOT NULL,
    creditos INT NOT NULL CHECK (creditos > 0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL
);

CREATE INDEX  IF NOT EXISTS idx_disciplina_codigo ON disciplina(codigo);

-- Tabela: Turma
CREATE TABLE IF NOT EXISTS turma (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    codigo VARCHAR(50) NOT NULL UNIQUE,
    disciplina_id UUID NOT NULL,
    professor_id UUID NOT NULL,
    vagas INT NOT NULL CHECK (vagas > 0),
    dia INT NOT NULL CHECK (dia BETWEEN 1 AND 7),
    turno INT NOT NULL CHECK (turno BETWEEN 1 AND 3),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    FOREIGN KEY (disciplina_id) REFERENCES disciplina(id) ON DELETE CASCADE,
    FOREIGN KEY (professor_id) REFERENCES professor(id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_turma_codigo ON turma(codigo);
CREATE INDEX IF NOT EXISTS idx_turma_disciplina ON turma(disciplina_id);
CREATE INDEX IF NOT EXISTS idx_turma_professor ON turma(professor_id);

-- Tabela: Matricula
CREATE TABLE IF NOT EXISTS matricula (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    aluno_id UUID NOT NULL,
    turma_id UUID NOT NULL,
    data TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) NOT NULL CHECK (status IN ('ATIVA', 'CANCELADA', 'CONCLUIDA')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (aluno_id) REFERENCES aluno(id) ON DELETE CASCADE,
    FOREIGN KEY (turma_id) REFERENCES turma(id) ON DELETE CASCADE,
    UNIQUE (aluno_id, turma_id)
);

CREATE INDEX IF NOT EXISTS idx_matricula_aluno ON matricula(aluno_id);
CREATE INDEX IF NOT EXISTS idx_matricula_turma ON matricula(turma_id);
CREATE INDEX IF NOT EXISTS idx_matricula_status ON matricula(status);

-- Tabela: PreRequisito
CREATE TABLE IF NOT EXISTS pre_requisito (
    disciplina_id UUID NOT NULL,
    prerequisito_id UUID NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (disciplina_id, prerequisito_id),
    FOREIGN KEY (disciplina_id) REFERENCES disciplina(id) ON DELETE CASCADE,
    FOREIGN KEY (prerequisito_id) REFERENCES disciplina(id) ON DELETE CASCADE,
    CHECK (disciplina_id != prerequisito_id)
);