import { describe, it, expect } from 'vitest';
import { app } from '../index'
import request from 'supertest'

describe('Checking the sum ep', () => {
  it('Will send 1 and 2 and expect 3', async() => {
    const res = await request(app).post('/sum').send({
      a: 1,
      b: 2
    })

    expect(res.statusCode).toBe(200);
    expect(res.body.answer).toBe(3); 
    expect(res.body.id).toEqual(expect.any(Number));
  })
})