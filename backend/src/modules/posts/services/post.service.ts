import {prisma} from '../../../lib/prisma';

export const createPost = async (supabaseId: string, title: string, content?: string) => {
  // 1. Locate the existing user synced via our DB trigger
  const user = await prisma.user.findUnique({
    where: { supabaseId }
  });

  if (!user) {
    throw new Error('User record out of sync');
  }

  // 2. Create the post natively tied to their internal DB id
  return await prisma.post.create({
    data: {
      title,
      content,
      authorId: user.id
    }
  });
};

export function getAllPosts() {
  throw new Error('Function not implemented.');
}
