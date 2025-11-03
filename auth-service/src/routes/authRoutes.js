import express from 'express';
import { register, login, verificarToken } from '../controllers/authController.js';

const router = express.Router();

/**
 * @route POST /api/auth/register
 * @desc Cadastra novo usuário
 * @access Público
 */
router.post('/register', register);

/**
 * @route POST /api/auth/login
 * @desc Realiza login e retorna JWT
 * @access Público
 */
router.post('/login', login);

/**
 * @route GET /api/auth/verify
 * @desc Verifica validade do token JWT
 * @access Privado
 */
router.get('/verify', verificarToken);

export default router;
