import express from "express";
import {
    getAlimentos,
    getAlimentoById,
    postAlimento,
    putAlimento,
    deleteAlimento,
    searchAlimentos,
    filterAlimentos
} from "../controllers/alimentoController.js";
import { authenticateToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

// búsqueda y filtrado
router.get("/search", searchAlimentos);
router.get("/filter", filterAlimentos);
router.get("/", getAlimentos);
router.get("/:id", getAlimentoById);

// crear, actualizar, eliminar
router.post("/", authenticateToken, postAlimento);
router.put("/:id", authenticateToken, putAlimento);
router.delete("/:id", authenticateToken, deleteAlimento);

export default router;