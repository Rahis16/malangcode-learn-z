import { Request, Response, NextFunction } from 'express'; // ⚡ Using standard Express Request now
import { AppError } from '../../../middleware/errorHandler';
import { prisma } from '../../../lib/prisma';

/**
 * Retrieves the currently logged-in user profile details
 */
export const getUserProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const supabaseUser = req.user; // ⚡ TypeScript understands this automatically thanks to declare global!

    if (!supabaseUser) {
      throw new AppError(404, 'User context not found.');
    }

    // Query Prisma DB to get extended fields including the related Profile
    const dbUser = await prisma.user.findUnique({
      where: { supabaseId: supabaseUser.id },
      include: { profile: true },
    });

    // Return sanitized data mapping perfectly to what the Zustand store expects
    return res.status(200).json({
      status: 'success',
      user: {
        id: supabaseUser.id,
        email: supabaseUser.email,
        name: dbUser?.name || supabaseUser.user_metadata?.full_name || supabaseUser.user_metadata?.name || '',
        avatar_url: supabaseUser.user_metadata?.avatar_url || '',
        contact: dbUser?.profile?.contact || '',
        hobbies: dbUser?.profile?.hobbies || [],
        level: dbUser?.profile?.level || '',
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Updates or creates the user's extended profile details (using 1-to-1 Profile model)
 */
export const updateUserProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const supabaseUser = req.user;

    if (!supabaseUser) {
      throw new AppError(404, 'User context not found.');
    }

    const { name, contact, hobbies, level } = req.body;

    // 1. Locate or create the clean User model entry
    let dbUser = await prisma.user.findUnique({
      where: { supabaseId: supabaseUser.id }
    });

    if (!dbUser) {
      dbUser = await prisma.user.create({
        data: {
          supabaseId: supabaseUser.id,
          email: supabaseUser.email || '',
          name: name || supabaseUser.user_metadata?.full_name || supabaseUser.user_metadata?.name || '',
        }
      });
    } else if (name) {
      dbUser = await prisma.user.update({
        where: { id: dbUser.id },
        data: { name }
      });
    }

    // 2. Upsert the 1-to-1 Profile model linked to User
    const dbProfile = await prisma.profile.upsert({
      where: { userId: dbUser.id },
      update: {
        contact,
        hobbies: Array.isArray(hobbies) ? hobbies : [],
        level,
      },
      create: {
        userId: dbUser.id,
        contact,
        hobbies: Array.isArray(hobbies) ? hobbies : [],
        level,
      },
    });

    return res.status(200).json({
      status: 'success',
      message: 'Profile updated successfully',
      user: {
        id: supabaseUser.id,
        email: supabaseUser.email,
        name: dbUser.name || '',
        avatar_url: supabaseUser.user_metadata?.avatar_url || '',
        contact: dbProfile.contact || '',
        hobbies: dbProfile.hobbies || [],
        level: dbProfile.level || '',
      },
    });
  } catch (error) {
    next(error);
  }
};