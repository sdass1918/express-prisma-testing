import { describe, it, expect } from 'vitest'
import request from 'supertest'
import { app } from '../index'

describe('This will test the sum ep', () => {
  it('sends 1 and 2 for sum and expects 3', async () => {
    const res = await request(app).post('/sum').send({
      a: 1,
      b: 2
    })
    expect(res.statusCode).toBe(200);
    expect(res.body.ans).toBe(3);
  });

  it('checks the invalid input path', async () => {
    const res = await request(app).post('/sum').send({
      a: 'ofibfcw',
      b: 3
    });
    expect(res.statusCode).toBe(411);
    expect(res.body.message).toBe('Invalid inputs for the calculation!');
  })
})