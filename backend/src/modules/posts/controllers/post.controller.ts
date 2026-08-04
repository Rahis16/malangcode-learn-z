import { Request, Response, NextFunction } from 'express';
import * as postService from '../services/post.service';
import { AppError } from '../../../middleware/errorHandler';

export const getPosts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const posts = await postService.getAllPosts();
    res.status(200).json({
      status: 'success',
      data: posts,
    });
  } catch (error) {
    next(error);
  }
};

export const getPost = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      throw new AppError(400, 'Invalid post ID provided');
    }

    const post = await postService.getPostById(id);
    if (!post) {
      throw new AppError(404, 'Post not found');
    }

    res.status(200).json({
      status: 'success',
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

export const createPost = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // req.user contains the full object returned securely from our middleware
    const supabaseId = req.user!.id; 
    const { title, content } = req.body;

    const newPost = await postService.createPost(supabaseId, title, content);

    res.status(201).json({
      status: 'success',
      data: newPost
    });
  } catch (error) {
    next(error);
  }
};