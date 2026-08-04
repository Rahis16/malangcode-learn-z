import { Router } from 'express';
import * as authController from '../controllers/auth.controller';

const router = Router();

router.get('/login', authController.loginWithGoogle);
router.get('/callback', authController.oauthCallback);
router.post('/refresh', authController.refreshTokens);
router.post('/logout', authController.logout);

export default router;