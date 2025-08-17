import express from 'express';
import { getRecommendation } from '../controllers/nanoInkRecommenderController';
import { authenticateToken } from '../middleware/authMiddleware';
const router = express.Router();

router.post('/recommender',authenticateToken, getRecommendation);

export default router;
