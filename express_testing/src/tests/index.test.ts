import { describe, it, expect } from '@jest/globals'
import request from 'supertest'
import { app } from '../index'

describe('Testing the sum ep', () => {
	it('adds 1 and 2 and expects 3', async() => {
		const res = await request(app).post('/sum').send({
			a: 1,
			b: 2
		});
		expect(res.statusCode).toBe(200);
		expect(res.body.ans).toBe(3);
	})
});
