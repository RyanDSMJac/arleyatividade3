import express from 'express';
import dotenv from 'dotenv';
import { getLatestContest, getContestByNumber } from './controllers/contextController.js';

// Carregar variáveis de ambiente
dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// Definindo as rotas
app.get('/api/latest', getLatestContest); // Rota para pegar o concurso mais recente
app.get('/api/contest/:number', getContestByNumber); // Rota para pegar o concurso específico

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});