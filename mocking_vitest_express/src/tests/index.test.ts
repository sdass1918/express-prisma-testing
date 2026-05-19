import { describe, it, expect, vi } from 'vitest'
import request from 'supertest'
import { app } from '../index'

vi.mock('../db', () => {
  return {
    prisma: {
      sum: {
        create: vi.fn()
      }
    }
  }
});


describe('Testing the post sum ep', () => {
  it('Will post 1 and 2 and expect 3', async () => {
    const res = await request(app).post('/sum').send({
      a: 1,
      b: 2
    })
    expect(res.statusCode).toBe(200);
    expect(res.body.ans).toBe(3);
  })

  it('Will send invalid input values', async() => {
    const res = await request(app).post('/sum').send({
      a: 'ertvwrv',
      b: 'drvertg'
    })

    expect(res.statusCode).toBe(411);
    expect(res.body.message).toBe('Invalid input values!');
  })
})

