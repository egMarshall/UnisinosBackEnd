-- Criar roles
INSERT INTO role (nome) VALUES 
    ('ADMIN'),
    ('PROFESSOR'),
    ('ALUNO');

-- Inserir usuário admin (senha: Admin@123)
INSERT INTO usuario (id, nome, email, senha_hash) VALUES 
    (uuid_generate_v4(), 'Administrador', 'admin@sistema.com', '$2b$10$rXKj5Iq5xQYJ5vKj5Iq5xOxQYJ5vKj5Iq5xQYJ5vKj5Iq5xQYJ5vK');

-- Associar admin ao role ADMIN
INSERT INTO usuario_role (usuario_id, role_id) 
SELECT u.id, r.id 
FROM usuario u, role r 
WHERE u.email = 'admin@sistema.com' AND r.nome = 'ADMIN';

-- Inserir disciplinas exemplo
INSERT INTO disciplina (codigo, nome, creditos) VALUES
    ('INF001', 'Introdução à Programação', 4),
    ('INF002', 'Estruturas de Dados', 4),
    ('INF003', 'Algoritmos', 4),
    ('INF004', 'Banco de Dados', 4),
    ('MAT001', 'Cálculo I', 6),
    ('INF005', 'Programação 1', 4);

-- Inserir pré-requisitos
INSERT INTO pre_requisito (disciplina_id, prerequisito_id)
SELECT d1.id, d2.id
FROM disciplina d1, disciplina d2
WHERE d1.codigo = 'INF002' AND d2.codigo = 'INF001';

INSERT INTO pre_requisito (disciplina_id, prerequisito_id)
SELECT d1.id, d2.id
FROM disciplina d1, disciplina d2
WHERE d1.codigo = 'INF003' AND d2.codigo = 'INF002';

INSERT INTO pre_requisito (disciplina_id, prerequisito_id)
SELECT d1.id, d2.id
FROM disciplina d1, disciplina d2
WHERE d1.codigo = 'INF004' AND d2.codigo = 'INF002';