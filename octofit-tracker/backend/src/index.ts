import express from 'express';
import dotenv from 'dotenv';
import db from './config/database';
import healthRouter from './routes/health';

dotenv.config();

const app = express();
const port = process.env.PORT ? parseInt(process.env.PORT) : 8000;

app.use(express.json());
app.use('/health', healthRouter);

app.get('/', (_req, res) => res.json({ message: 'OctoFit Tracker API' }));

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
