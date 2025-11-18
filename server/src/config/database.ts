import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config(); // Carrega as variáveis de ambiente

// Obtenha as variáveis de ambiente
const user = process.env.DB_USER;
const password = process.env.DB_PASSWORD;
const host = process.env.DB_HOST;
const database = process.env.DB_NAME;
const port = parseInt(process.env.DB_PORT || '5432', 10); // Se não estiver definida, usa a porta padrão 5432

// Verifique se as variáveis de ambiente estão definidas
if (!user || !password || !host || !database) {
  throw new Error('Por favor, defina todas as variáveis de ambiente necessárias (DB_USER, DB_PASSWORD, DB_HOST, DB_NAME).');
}

// Criação da instância do Pool de conexão
const pool = new Pool({
  user,
  password,
  host,
  database,
  port,
});

export default pool;