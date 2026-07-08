import express from 'express';
import mongoose from 'mongoose';
import { Activity, LeaderboardEntry, Team, User, Workout } from '../models';

const router = express.Router();

const port = process.env.PORT || '8000';
const codespaceName = process.env.CODESPACE_NAME;
const apiBaseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : `http://localhost:${port}`;

const sendCollection = async (res: express.Response, loader: () => Promise<unknown>) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db');
    }

    const items = await loader();
    res.json({ items, apiBaseUrl });
  } catch (error) {
    console.error('Error loading API collection:', error);
    res.status(500).json({ error: 'Unable to load collection' });
  }
};

router.get(['/users', '/users/'], async (_req, res) => {
  await sendCollection(res, () => User.find({}).lean());
});

router.get(['/teams', '/teams/'], async (_req, res) => {
  await sendCollection(res, () => Team.find({}).populate('members').populate('captain').lean());
});

router.get(['/activities', '/activities/'], async (_req, res) => {
  await sendCollection(res, () => Activity.find({}).populate('user').lean());
});

router.get(['/leaderboard', '/leaderboard/'], async (_req, res) => {
  await sendCollection(res, () => LeaderboardEntry.find({}).sort({ points: -1 }).lean());
});

router.get(['/workouts', '/workouts/'], async (_req, res) => {
  await sendCollection(res, () => Workout.find({}).lean());
});

export default router;
