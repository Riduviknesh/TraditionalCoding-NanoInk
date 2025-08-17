import { Request, Response } from 'express';
import { runClosedLoopWithMock } from '../services/closedLoopService';

export const handleClosedLoopMock = async (req: Request, res: Response): Promise<void> => {
  try {
    const input = req.body;

    if (!input.material || !input.initialFluence || !input.scanSpeed || !input.targetSize || !input.targetAbsorbance || !input.estimatedTime) {
      res.status(400).json({ error: "Missing required input fields" });
      return;
    }

    const result = await runClosedLoopWithMock(input);
    res.status(200).json(result);
  } catch (error: any) {
    console.error("❌ Error in Closed Loop Mock Controller:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
