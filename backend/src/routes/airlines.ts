import { Router, Request, Response } from 'express';
import { pool } from '../database/db';
import { mockAirlines } from '../data/mockData';

const router = Router();

router.get('/', async (_req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM airlines ORDER BY name');
    res.json(result.rows);
  } catch {
    res.json(mockAirlines);
  }
});

export default router;
