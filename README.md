
---

# 📚 API Gestão Acadêmica (Back-End Unisinos)

Sistema back-end para gestão acadêmica com autenticação JWT e autorização baseada em papéis (RBAC - Role-Based Access Control).

## 🚀 Tecnologias

- **NestJS** v11 - Framework Node.js 
- **TypeScript** - Tipagem para Javascript
- **PostgreSQL** - Banco de dados relacional
- **TypeORM** - ORM para TypeScript/JavaScript
- **JWT** - Autenticação via tokens
- **Bcrypt** - Hash de senhas
- **Swagger** - Documentação automática da API
- **Docker** - Containerização do banco de dados

## 📋 Pré-requisitos

- **Node.js** 18+ e **npm**
- **Docker** e **Docker Compose** (para o banco de dados)
- **PostgreSQL** 15+ (caso não use Docker)

## ⚙️ Configuração e Instalação

### 1. Clone o repositório

```bash
git clone [<https://github.com/egMarshall/unisinosDesafioBack.git>](https://github.com/egMarshall/UnisinosBackEnd.git)
cd gestao-academica-api
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=gestao_academica

# JWT
JWT_SECRET=sua_chave_secreta_super_segura_aqui
JWT_EXPIRATION=1h
JWT_REFRESH_EXPIRATION=7d

# Application
PORT=3000
NODE_ENV=development
```

### 4. Inicie o banco de dados (Docker)

```bash
docker-compose up -d
```

Isso irá:
- Criar um container PostgreSQL
- Executar automaticamente o schema (`schema_postgres.sql`)
- Executar automaticamente o seed (`seed.sql`) com dados iniciais

### 5. Crie o usuário administrador

```bash
npm run seed:admin
```

### 6. Execute a aplicação

```bash
# Desenvolvimento (com hot-reload)
npm run start:dev

# Produção
npm run build
npm run start:prod
```

A API estará disponível em: **http://localhost:3000**

## 🔑 Credenciais de Acesso Padrão

Após executar o seed, um usuário administrador é criado automaticamente:

| Campo   | Valor               |
|---------|---------------------|
| **Email**   | `admin@sistema.com` |
| **Senha**   | `Admin@123`         |
| **Role**    | `ADMIN`             |


## 📖 Documentação da API (Swagger)

A documentação interativa da API está disponível na **página inicial**:

🌐 **http://localhost:3000/**

O Swagger UI permite:
- ✅ Visualizar todos os endpoints disponíveis
- ✅ Testar requisições diretamente no navegador
- ✅ Autenticar com JWT Bearer Token
- ✅ Ver schemas de request/response
- ✅ Validar payloads

### Como usar a autenticação no Swagger:

1. Acesse http://localhost:3000/
2. Faça login via endpoint `POST /auth/login`
3. Copie o `accessToken` retornado
4. Clique no botão **"Authorize"** (🔓) no topo da página
5. Cole o token no campo `Value` (não precisa adicionar "Bearer")
6. Clique em **"Authorize"** e depois **"Close"**
7. Agora você pode testar endpoints protegidos

## 👥 Papéis e Permissões

O sistema possui 3 papéis (roles) com permissões distintas:

| Role | Descrição | Permissões |
|------|-----------|------------|
| **ADMIN** | Administrador do sistema | Acesso total: gerenciar usuários, disciplinas, turmas |
| **PROFESSOR** | Professor | Criar/editar turmas, visualizar matrículas |
| **ALUNO** | Aluno | Visualizar disciplinas/turmas, realizar matrículas |



## 🔐 Autenticação JWT

Todas as rotas (exceto `/auth/login` e `/auth/refresh`) requerem autenticação via JWT Bearer Token.

### Header necessário:
```
Authorization: Bearer <seu_token_jwt>
```

### Exemplo com cURL:
```bash
# 1. Fazer login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@sistema.com",
    "senha": "Admin@123"
  }'

# 2. Usar token retornado
curl -X GET http://localhost:3000/api/disciplinas \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

## 🛣️ Principais Endpoints

| Método | Endpoint | Descrição | Permissão |
|--------|----------|-----------|-----------|
| `POST` | `/auth/login` | Fazer login | Público |
| `POST` | `/auth/refresh` | Renovar token | Público |
| `GET` | `/api/usuarios/:id` | Buscar usuário | ADMIN |
| `POST` | `/api/usuarios` | Criar usuário | ADMIN |
| `GET` | `/api/disciplinas` | Listar disciplinas | Autenticado |
| `POST` | `/api/disciplinas` | Criar disciplina | ADMIN |
| `GET` | `/api/turmas` | Listar turmas | Autenticado |
| `POST` | `/api/turmas` | Criar turma | ADMIN, PROFESSOR |
| `GET` | `/api/matriculas` | Minhas matrículas | ALUNO |
| `POST` | `/api/matriculas` | Realizar matrícula | ALUNO |


## 🎯 Recursos Principais

### ✅ Sistema de Autenticação
- Login com email/senha
- Geração de JWT tokens
- Refresh token
- Hash de senhas com bcrypt

### ✅ Controle de Acesso (RBAC)
- Decoradores de proteção de rotas
- Guards de autenticação e autorização
- Múltiplos papéis por usuário

### ✅ Gestão Acadêmica
- CRUD completo de disciplinas
- Sistema de pré-requisitos
- Gerenciamento de turmas
- Controle de vagas
- Validação de conflitos de horário
- Matrículas com validações automáticas

## 🗄️ Estrutura do Banco de Dados

### Principais Entidades:

- **Usuario** - Usuários do sistema (admin, professores, alunos)
- **Role** - Papéis de acesso (ADMIN, PROFESSOR, ALUNO)
- **Aluno** - Informações específicas de alunos (matrícula)
- **Professor** - Informações específicas de professores (SIAPE)
- **Disciplina** - Disciplinas oferecidas (código, nome, créditos)
- **Turma** - Turmas disponíveis (disciplina + professor + horário)
- **Matricula** - Matrículas dos alunos nas turmas

### Relacionamentos:

- Usuario **N:N** Role (um usuário pode ter múltiplos papéis)
- Disciplina **N:N** Disciplina (pré-requisitos)
- Turma **N:1** Disciplina
- Turma **N:1** Professor
- Matricula **N:1** Aluno
- Matricula **N:1** Turma

## 📄 Autor

Criado por [**Érico Gaiger Marshall**](https://www.ericomarshall.com.br).

---
