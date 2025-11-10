import express from 'express';
import {
    getUsers,
    getUserById,
    postUser,
    putUser,
    deleteUser
} from '../controllers/userController.js';
import { authenticateToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/', authenticateToken, getUsers);
router.get('/:id', authenticateToken, getUserById);
router.post('/', authenticateToken, postUser);
router.put('/:id', authenticateToken, putUser);
router.delete('/:id', authenticateToken, deleteUser);

export default router;