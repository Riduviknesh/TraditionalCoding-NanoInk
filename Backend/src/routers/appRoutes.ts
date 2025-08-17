import { Router } from 'express';
import userRoutes from './userRoutes';
import nanoInkRouter from './nanoInkRouter';
import closedLoopRouter from './closedLoopRouter';

const router = Router();
router.use('/auth', userRoutes);
router.use('/nanoink', nanoInkRouter);
router.use('/closedloop', closedLoopRouter);

export default router;
