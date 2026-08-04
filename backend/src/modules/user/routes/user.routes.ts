import { Router } from 'express';
import { requireAuth } from '../../../middleware/auth'; // 👈 Check this path!
import { getUserProfile, updateUserProfile } from '../controllers/user.controller';

const router = Router();
router.get('/profile', requireAuth, getUserProfile);
router.post('/profile', requireAuth, updateUserProfile);

export default router;