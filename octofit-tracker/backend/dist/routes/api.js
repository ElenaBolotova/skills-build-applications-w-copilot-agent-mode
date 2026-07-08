"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const models_1 = require("../models");
const router = express_1.default.Router();
const port = process.env.PORT || '8000';
const codespaceName = process.env.CODESPACE_NAME;
const apiBaseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : `http://localhost:${port}`;
const sendCollection = async (res, loader) => {
    try {
        if (mongoose_1.default.connection.readyState !== 1) {
            await mongoose_1.default.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db');
        }
        const items = await loader();
        res.json({ items, apiBaseUrl });
    }
    catch (error) {
        console.error('Error loading API collection:', error);
        res.status(500).json({ error: 'Unable to load collection' });
    }
};
router.get(['/users', '/users/'], async (_req, res) => {
    await sendCollection(res, () => models_1.User.find({}).lean());
});
router.get(['/teams', '/teams/'], async (_req, res) => {
    await sendCollection(res, () => models_1.Team.find({}).populate('members').populate('captain').lean());
});
router.get(['/activities', '/activities/'], async (_req, res) => {
    await sendCollection(res, () => models_1.Activity.find({}).populate('user').lean());
});
router.get(['/leaderboard', '/leaderboard/'], async (_req, res) => {
    await sendCollection(res, () => models_1.LeaderboardEntry.find({}).sort({ points: -1 }).lean());
});
router.get(['/workouts', '/workouts/'], async (_req, res) => {
    await sendCollection(res, () => models_1.Workout.find({}).lean());
});
exports.default = router;
