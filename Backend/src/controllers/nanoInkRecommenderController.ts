import { Request, Response } from 'express';
import { generateInkRecommendation } from '../services/nanoInkRecommenderService';

export const getRecommendation = async (req: Request, res: Response) => {
  try {
    const result = await generateInkRecommendation(req.body);
    res.status(200).json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
