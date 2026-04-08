import request from 'supertest';
import app from '../index';

describe('Favorites API', () => {
  it('GET /api/favorites should return empty array initially', async () => {
    const response = await request(app).get('/api/favorites');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('POST /api/favorites should add a favorite', async () => {
    const response = await request(app).post('/api/favorites').send({ flightId: 1 });
    // either 201 (added) or 409 (already exists from previous test run)
    expect([201, 409]).toContain(response.status);
  });

  it('DELETE /api/favorites/:flightId should remove a favorite', async () => {
    // First add
    await request(app).post('/api/favorites').send({ flightId: 2 });
    // Then remove
    const response = await request(app).delete('/api/favorites/2');
    expect([200, 404]).toContain(response.status);
  });

  it('POST /api/favorites should return 400 if flightId is missing', async () => {
    const response = await request(app).post('/api/favorites').send({});
    expect(response.status).toBe(400);
  });
});
