import { Router, Request, Response } from 'express';
import { pool } from '../database/db';
import { mockFlights } from '../data/mockData';
import { FavoriteItem } from '../types';

const router = Router();

const favorites: FavoriteItem[] = [];

router.get('/', async (_req: Request, res: Response) => {
  const flightIds = favorites.map(f => f.flightId);
  
  if (flightIds.length === 0) {
    res.json([]);
    return;
  }

  try {
    const query = `
      SELECT f.*, 
        a.name as airline_name, a.code as airline_code,
        oc.name as origin_name, oc.code as origin_code,
        dc.name as destination_name, dc.code as destination_code
      FROM flights f
      JOIN airlines a ON f.airline_id = a.id
      JOIN cities oc ON f.origin_id = oc.id
      JOIN cities dc ON f.destination_id = dc.id
      WHERE f.id = ANY($1)
    `;
    const result = await pool.query(query, [flightIds]);
    res.json(result.rows);
  } catch {
    const flights = mockFlights.filter(f => flightIds.includes(f.id));
    res.json(flights);
  }
});

router.post('/', (req: Request, res: Response) => {
  const { flightId } = req.body as { flightId: number };
  
  if (!flightId) {
    res.status(400).json({ error: 'flightId is required' });
    return;
  }

  const exists = favorites.some(f => f.flightId === flightId);
  if (exists) {
    res.status(409).json({ error: 'Already in favorites' });
    return;
  }

  favorites.push({ flightId, addedAt: new Date().toISOString() });
  res.status(201).json({ success: true });
});

router.delete('/:flightId', (req: Request, res: Response) => {
  const { flightId } = req.params;
  const index = favorites.findIndex(f => f.flightId === parseInt(flightId));
  
  if (index === -1) {
    res.status(404).json({ error: 'Not in favorites' });
    return;
  }

  favorites.splice(index, 1);
  res.json({ success: true });
});

export default router;
