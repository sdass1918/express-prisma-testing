import express from 'express'
import { z } from 'zod'
import { prisma } from './db';

export const app = express();
app.use(express.json());

const inputSchema = z.object({
  a: z.number(),
  b: z.number()
})

app.post('/sum', async (req, res) => {
  const parsedBody = inputSchema.safeParse(req.body); 
  if (!parsedBody.success) {
    return res.status(411).send({
      message: 'Invalid input types!'
    })
  }
  const a = parsedBody.data.a;
  const b = parsedBody.data.b;

  const ans = a + b;


  const response = await prisma.sum.create({
    data: {
      a: a,
      b: b,
      result: ans
    }
  })

  res.status(200).send({
    answer: ans,
    id: response.id
  })
})