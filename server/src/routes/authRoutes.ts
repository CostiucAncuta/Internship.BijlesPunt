import express from 'express';
import { adminLogin, refreshAccessToken, logout } from '../controllers/auth/authController';

const router = express.Router();

router.post('/login', adminLogin);
router.post('/refresh', refreshAccessToken);
router.post('/logout', logout);

export default router;