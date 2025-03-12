import express from 'express';
import { adminLogin, refreshAccessToken } from '../controllers/auth/authController';

const router = express.Router();

router.post('/login', adminLogin);
router.post('/refresh', refreshAccessToken);

export default router;