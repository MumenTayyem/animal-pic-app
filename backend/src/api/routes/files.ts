import express from 'express';
import config from '../../config';

const router = express.Router();

router.use(express.static(config.uploadDir));

export default router;
