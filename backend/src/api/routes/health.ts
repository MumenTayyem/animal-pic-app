import express from 'express';
import { ready } from '../controllers/health';

const router = express.Router();

router.get('/ready', ready);

export default router;
