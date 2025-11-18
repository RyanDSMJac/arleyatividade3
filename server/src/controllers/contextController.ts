import type { Request, Response } from 'express';
import pool from '../config/database.js'; // Certifique-se de importar o pool corretamente

// Exemplo de rota para pegar o concurso mais recente
export const getLatestContest = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM megasena ORDER BY concurso DESC LIMIT 1');
    return res.json(result.rows[0]); // Retorna o concurso mais recente
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao buscar concurso.' });
  }
};

// Exemplo de rota para pegar um concurso específico pelo número
export const getContestByNumber = async (req: Request, res: Response) => {
  const { number } = req.params; // Obtenha o número do concurso da URL
  try {
    const result = await pool.query('SELECT * FROM megasena WHERE concurso = $1', [number]);
    if (result.rows.length > 0) {
      return res.json(result.rows[0]); // Retorna o concurso encontrado
    } else {
      return res.status(404).json({ message: `Concurso ${number} não encontrado.` });
    }
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao buscar concurso.' });
  }
};