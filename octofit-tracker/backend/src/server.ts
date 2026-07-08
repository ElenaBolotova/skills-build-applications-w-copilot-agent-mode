import express from 'express';
import dotenv from 'dotenv';
import { connectToDatabase } from './config/database';
import healthRouter from './routes/health';
import apiRouter from './routes/api';

dotenv.config();

const app = express();
const port = process.env.PORT ? parseInt(process.env.PORT) : 8000;
const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : `http://localhost:${port}`;

app.use(express.json());
app.use('/health', healthRouter);
app.use('/api', apiRouter);

app.get('/', (_req, res) => res.json({ message: 'OctoFit Tracker API', baseUrl }));

connectToDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
      console.log(`API base URL: ${baseUrl}`);
    });
  })
  .catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });
