import express from 'express';
import { register, login, verifyToken } from '../controllers/authController.js';
import { authenticateToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/verify', authenticateToken, verifyToken);

export default router;