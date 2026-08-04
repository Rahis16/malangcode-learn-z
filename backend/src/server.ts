console.log("📍 [TRACE 1] server.ts file loaded completely.");

import dotenv from 'dotenv';
dotenv.config(); // Must be called before importing app or db
import app from './app';
import { connectDb } from './lib/db';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Verify DB connection on startup
     await connectDb();

    app.listen(PORT, () => {
      console.log(`Server is running smoothly on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start the server due to database connection error:', error);
    process.exit(1);
  }
};

startServer();