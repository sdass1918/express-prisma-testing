import { describe, it, expect, vi } from 'vitest'
import request from 'supertest'
import { app } from '../index'
import { prisma } from '../__mocks__/db'

vi.mock('../db');

describe('This will test the sum ep', () => {
  it('sends 1 and 2 for sum and expects 3', async () => {
    prisma.sum.create.mockResolvedValue({
      id: 1,
      a: 1,
      b: 2,
      result: 3
    })
    vi.spyOn(prisma.sum, "create");
    const res = await request(app).post('/sum').send({
      a: 1,
      b: 2
    })

    expect(prisma.sum.create).toHaveBeenCalledWith({
      data: {
        a: 1,
        b: 2,
        result: 3
      }
    })
    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(1);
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