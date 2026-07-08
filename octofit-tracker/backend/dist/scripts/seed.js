"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const models_1 = require("../models");
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose_1.default.connect(connectionString);
        console.log('Connected to octofit_db');
        await Promise.all([
            models_1.User.deleteMany({}),
            models_1.Team.deleteMany({}),
            models_1.Activity.deleteMany({}),
            models_1.LeaderboardEntry.deleteMany({}),
            models_1.Workout.deleteMany({}),
        ]);
        const users = await models_1.User.insertMany([
            {
                username: 'alex',
                email: 'alex@example.com',
                fullName: 'Alex Chen',
                role: 'captain',
                age: 29,
                city: 'Seattle',
            },
            {
                username: 'maria',
                email: 'maria@example.com',
                fullName: 'Maria Lopez',
                role: 'member',
                age: 27,
                city: 'Austin',
            },
            {
                username: 'sam',
                email: 'sam@example.com',
                fullName: 'Sam Patel',
                role: 'coach',
                age: 35,
                city: 'Chicago',
            },
        ]);
        const [alex, maria, sam] = users;
        const teams = await models_1.Team.insertMany([
            {
                name: 'River Runners',
                sport: 'Running',
                members: [alex._id, maria._id],
                captain: alex._id,
            },
            {
                name: 'Peak Pioneers',
                sport: 'Cycling',
                members: [sam._id],
                captain: sam._id,
            },
        ]);
        await models_1.Activity.insertMany([
            {
                user: alex._id,
                type: 'run',
                durationMinutes: 35,
                calories: 320,
                completedAt: new Date('2026-07-07T07:30:00Z'),
            },
            {
                user: maria._id,
                type: 'strength',
                durationMinutes: 45,
                calories: 280,
                completedAt: new Date('2026-07-07T18:00:00Z'),
            },
            {
                user: sam._id,
                type: 'swim',
                durationMinutes: 30,
                calories: 240,
                completedAt: new Date('2026-07-06T06:00:00Z'),
            },
        ]);
        await models_1.LeaderboardEntry.insertMany([
            {
                user: alex._id,
                username: alex.username,
                points: 980,
                streak: 12,
            },
            {
                user: maria._id,
                username: maria.username,
                points: 940,
                streak: 9,
            },
            {
                user: sam._id,
                username: sam.username,
                points: 910,
                streak: 7,
            },
        ]);
        await models_1.Workout.insertMany([
            {
                name: 'Morning Mobility',
                difficulty: 'easy',
                durationMinutes: 20,
                focus: 'mobility',
                equipment: ['mat'],
            },
            {
                name: 'HIIT Circuit',
                difficulty: 'hard',
                durationMinutes: 30,
                focus: 'cardio',
                equipment: ['jump rope', 'bench'],
            },
            {
                name: 'Core Builder',
                difficulty: 'moderate',
                durationMinutes: 25,
                focus: 'core',
                equipment: ['mat'],
            },
        ]);
        console.log('Database seeding complete');
        console.log(`Seeded ${users.length} users, ${teams.length} teams, activities, leaderboard entries, and workouts.`);
        await mongoose_1.default.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
