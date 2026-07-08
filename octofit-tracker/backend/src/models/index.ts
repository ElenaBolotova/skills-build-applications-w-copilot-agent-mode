import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  fullName: { type: String, required: true },
  role: { type: String, enum: ['member', 'captain', 'coach'], default: 'member' },
  age: { type: Number, min: 16 },
  city: String,
  createdAt: { type: Date, default: Date.now },
});

const teamSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  sport: { type: String, required: true },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  captain: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
});

const activitySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, required: true },
  durationMinutes: { type: Number, required: true, min: 1 },
  calories: { type: Number, required: true, min: 0 },
  completedAt: { type: Date, default: Date.now },
});

const leaderboardSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  username: { type: String, required: true },
  points: { type: Number, required: true, min: 0 },
  streak: { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now },
});

const workoutSchema = new mongoose.Schema({
  name: { type: String, required: true },
  difficulty: { type: String, enum: ['easy', 'moderate', 'hard'], default: 'moderate' },
  durationMinutes: { type: Number, required: true, min: 10 },
  focus: { type: String, required: true },
  equipment: [{ type: String }],
});

export const User = mongoose.model('User', userSchema);
export const Team = mongoose.model('Team', teamSchema);
export const Activity = mongoose.model('Activity', activitySchema);
export const LeaderboardEntry = mongoose.model('LeaderboardEntry', leaderboardSchema);
export const Workout = mongoose.model('Workout', workoutSchema);
