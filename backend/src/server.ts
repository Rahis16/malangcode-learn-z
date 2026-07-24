console.log("📍 [TRACE 1] server.ts file loaded completely.");

import dotenv from 'dotenv';
dotenv.config(); // Must be called before importing app or db
import app from './app';
import {prisma} from './lib/prisma';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Verify DB connection on startup
    await prisma.$connect();
    console.log('Successfully connected to Supabase database via Prisma.');

    app.listen(PORT, () => {
      console.log(`Server is running smoothly on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start the server due to database connection error:', error);
    process.exit(1);
  }
};

startServer();