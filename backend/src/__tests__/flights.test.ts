import request from 'supertest';
import app from '../index';

describe('GET /api/flights/search', () => {
  it('should return 400 if missing required params', async () => {
    const response = await request(app).get('/api/flights/search');
    expect(response.status).toBe(400);
  });

  it('should return search results with valid params', async () => {
    const response = await request(app).get('/api/flights/search').query({
      origin: 'IST',
      destination: 'ESB',
      date: '2025-06-01',
      passengers: 1,
      tripType: 'one-way',
    });
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('outbound');
    expect(Array.isArray(response.body.outbound)).toBe(true);
  });

  it('should return round-trip results when tripType is round-trip', async () => {
    const response = await request(app).get('/api/flights/search').query({
      origin: 'IST',
      destination: 'ESB',
      date: '2025-06-01',
      returnDate: '2025-06-08',
      passengers: 1,
      tripType: 'round-trip',
    });
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('outbound');
    expect(response.body).toHaveProperty('return');
  });
});

describe('GET /api/flights/:id', () => {
  it('should return 404 for non-existent flight', async () => {
    const response = await request(app).get('/api/flights/99999');
    expect(response.status).toBe(404);
  });

  it('should return flight details for existing flight', async () => {
    const response = await request(app).get('/api/flights/1');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('flight_number');
  });
});
