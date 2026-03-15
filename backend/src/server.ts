import cors from 'cors';
import dotenv from 'dotenv';
import express, { Request, Response } from 'express';
import mongoose from 'mongoose';
import { MessageModel } from './models/Message.js';

dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 5000;
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error('MONGODB_URI is required. Set it in backend/.env');
}

app.use(cors());
app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
  res.status(200).send('Server is up and running');
});

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true, service: 'portfolio-backend' });
});

app.post('/api/contact', async (req: Request, res: Response) => {
  try {
    const { name, email, message } = req.body as {
      name?: string;
      email?: string;
      message?: string;
    };

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const created = await MessageModel.create({
      name,
      email,
      message,
    });

    return res.status(201).json({
      success: true,
      id: created._id,
      createdAt: created.createdAt,
    });
  } catch (error) {
    console.error('Failed to save message:', error);
    return res.status(500).json({ error: 'Failed to save message' });
  }
});

app.get('/api/messages', async (_req: Request, res: Response) => {
  try {
    const messages = await MessageModel.find().sort({ createdAt: -1 }).lean();
    return res.json(messages);
  } catch (error) {
    console.error('Failed to fetch messages:', error);
    return res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

async function bootstrap() {
  try {
    await mongoose.connect(mongoUri as string);
    console.log('Connected to MongoDB');

    app.listen(port, '0.0.0.0', () => {
      console.log(`Backend running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Startup error:', error);
    process.exit(1);
  }
}

bootstrap();
