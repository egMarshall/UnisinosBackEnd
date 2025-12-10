import { config } from 'dotenv';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import * as path from 'path';

config({ path: path.resolve(__dirname, '../.env') });

async function seedAdmin() {
  const dataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_DATABASE || 'gestao_academica',
  });

  try {
    console.log('🔌 Conectando ao banco de dados...');
    await dataSource.initialize();
    console.log('✅ Conectado ao banco de dados');

    console.log('🔐 Gerando hash da senha...');
    const senhaHash = await bcrypt.hash('Admin@123', 10);
    console.log(`✅ Hash gerado: ${senhaHash.substring(0, 20)}...`);

    const adminExists = await dataSource.query(
      `SELECT id FROM usuario WHERE email = 'admin@sistema.com'`
    );

    if (adminExists.length > 0) {
      console.log('⚠️  Usuário admin já existe. Atualizando senha...');
      await dataSource.query(
        `UPDATE usuario SET senha_hash = $1 WHERE email = 'admin@sistema.com'`,
        [senhaHash]
      );
      console.log('✅ Senha do admin atualizada!');
    } else {
      console.log('➕ Criando usuário admin...');
      
      const result = await dataSource.query(
        `INSERT INTO usuario (nome, email, senha_hash) 
         VALUES ($1, $2, $3) 
         RETURNING id`,
        ['Administrador', 'admin@sistema.com', senhaHash]
      );
      
      const adminId = result[0].id;
      console.log(`✅ Usuário admin criado! ID: ${adminId}`);

      const roleResult = await dataSource.query(
        `SELECT id FROM role WHERE nome = 'ADMIN'`
      );

      if (roleResult.length === 0) {
        throw new Error('❌ Role ADMIN não encontrada. Execute o schema primeiro (docker-compose up -d).');
      }

      const roleId = roleResult[0].id;
      console.log(`✅ Role ADMIN encontrada! ID: ${roleId}`);

      const associationExists = await dataSource.query(
        `SELECT * FROM usuario_role WHERE usuario_id = $1 AND role_id = $2`,
        [adminId, roleId]
      );

      if (associationExists.length === 0) {
        await dataSource.query(
          `INSERT INTO usuario_role (usuario_id, role_id) VALUES ($1, $2)`,
          [adminId, roleId]
        );
        console.log('✅ Role ADMIN associada ao usuário!');
      } else {
        console.log('ℹ️  Role ADMIN já estava associada ao usuário');
      }
    }

    console.log('\n🎉 Seed completo com sucesso!\n');
    console.log('═══════════════════════════════════');
    console.log('📧 Email: admin@sistema.com');
    console.log('🔑 Senha: Admin@123');
    console.log('👤 Role: ADMIN');
    console.log('═══════════════════════════════════\n');

  } catch (error) {
    console.error('\n❌ Erro ao executar seed:');
    if (error instanceof Error) {
      console.error(`   ${error.message}`);
      if (error.message.includes('connect')) {
        console.error('\n💡 Dica: Verifique se o banco está rodando: docker-compose up -d');
      }
    } else {
      console.error(error);
    }
    process.exit(1);
  } finally {
    if (dataSource.isInitialized) {
      await dataSource.destroy();
      console.log('👋 Conexão com banco encerrada');
    }
  }
}

seedAdmin().catch((error) => {
  console.error('❌ Erro fatal:', error);
  process.exit(1);
});