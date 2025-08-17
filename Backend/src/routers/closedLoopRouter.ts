import express from 'express';
import { handleClosedLoopMock } from '../controllers/closedLoopMockController';
import { handleClosedLoopGPT } from '../controllers/closedLoopGPTController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/mock',authenticateToken, handleClosedLoopMock);
router.post('/gpt',authenticateToken, handleClosedLoopGPT);

export default router;
