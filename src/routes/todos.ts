import { Router, Request, Response } from 'express';

const router = Router();

// Skeleton endpoint for stretch feature
router.post('/', (req: Request, res: Response) => {
  res.status(501).json({
    message: 'Not Implemented',
    note: 'TODO: Implement POST /todos endpoint'
  });
});

export default router;
