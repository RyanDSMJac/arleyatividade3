import { Router } from 'express';
import { getLatestContest, getContestByNumber } from '../controllers/contextController.js';

const router = Router();

router.get('/latest', getLatestContest);
router.get('/contest/:number', getContestByNumber);

export default router;