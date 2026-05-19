import express from 'express';
import { save, getLatest } from '../controllers/image';
import bodyValidator from '../middleware/bodyValidator';
import { saveSchema } from '../validators/image';

const router = express.Router();

router.post('/save', bodyValidator(saveSchema), save);
router.get('/latest', getLatest);

export default router;
