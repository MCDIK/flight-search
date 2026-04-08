import { Router, Request, Response } from 'express';
import { pool } from '../database/db';
import { mockFlights } from '../data/mockData';
import { SearchParams } from '../types';

const router = Router();

router.get('/search', async (req: Request, res: Response) => {
  const { origin, destination, date, returnDate, passengers, tripType } = req.query as unknown as SearchParams;
  
  if (!origin || !destination || !date) {
    res.status(400).json({ error: 'origin, destination, and date are required' });
    return;
  }

  const passengersNum = Number(passengers) || 1;
  const requestedDate = new Date(date);
  const dayOfWeek = requestedDate.getDay();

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
      WHERE oc.code = $1 AND dc.code = $2
        AND $3 = ANY(f.days_of_week)
        AND f.available_seats >= $4
      ORDER BY f.price ASC
    `;
    
    const outboundResult = await pool.query(query, [origin, destination, dayOfWeek, passengersNum]);
    
    const result: { outbound: unknown[]; return?: unknown[] } = {
      outbound: outboundResult.rows,
    };

    if (tripType === 'round-trip' && returnDate) {
      const returnRequestedDate = new Date(returnDate);
      const returnDayOfWeek = returnRequestedDate.getDay();
      const returnResult = await pool.query(query, [destination, origin, returnDayOfWeek, passengersNum]);
      result.return = returnResult.rows;
    }

    res.json(result);
  } catch {
    // Fallback to mock data
    const outbound = mockFlights.filter(
      f => f.origin_code === origin && f.destination_code === destination && f.available_seats >= passengersNum
    );

    const result: { outbound: unknown[]; return?: unknown[] } = { outbound };

    if (tripType === 'round-trip' && returnDate) {
      const returnFlights = mockFlights.filter(
        f => f.origin_code === destination && f.destination_code === origin && f.available_seats >= passengersNum
      );
      result.return = returnFlights;
    }

    res.json(result);
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  const { id } = req.params;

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
      WHERE f.id = $1
    `;
    const result = await pool.query(query, [parseInt(id)]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Flight not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch {
    const flight = mockFlights.find(f => f.id === parseInt(id));
    if (!flight) {
      res.status(404).json({ error: 'Flight not found' });
      return;
    }
    res.json(flight);
  }
});

export default router;
