import { Router } from 'express';
import * as postController from '../controllers/post.controller';
import { requireAuth } from '../../../middleware/auth';

const router = Router();

// Public route
router.get('/', postController.getPosts);

// Protected route - requires standard authorization header
router.post('/', requireAuth, postController.createPost);

export default router;