import { Router, Request, Response } from 'express';
import { pool } from '../database/db';
import { mockCities } from '../data/mockData';

const router = Router();

router.get('/', async (_req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM cities ORDER BY name');
    res.json(result.rows);
  } catch {
    res.json(mockCities);
  }
});

export default router;
