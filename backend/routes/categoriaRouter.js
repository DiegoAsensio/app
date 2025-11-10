import express from "express";
import {
    getCategorias,
    getCategoriaById,
    postCategoria,
    putCategoria,
    deleteCategoria
} from "../controllers/categoriaController.js";
import { authenticateToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

// Rutas públicas
router.get("/", getCategorias);
router.get("/:id", getCategoriaById);

// Rutas protegidas
router.post("/", authenticateToken, postCategoria);
router.put("/:id", authenticateToken, putCategoria);
router.delete("/:id", authenticateToken, deleteCategoria);

export default router;