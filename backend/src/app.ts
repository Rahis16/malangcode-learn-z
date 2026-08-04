import express from 'express';
import cors from 'cors';
import morgan from 'morgan'; // ⚡ Import the logger
import postRoutes from './modules/posts/routes/post.routes';
import { errorHandler } from './middleware/errorHandler';
import authRoutes from './modules/auth/routes/auth.routes';
import cookieParser from 'cookie-parser'; // ⚡ Add this import
import { csrfGuard } from './middleware/csrfGuard';
import userRoutes from './modules/user/routes/user.routes';

const app = express();

// Configure CORS to only allow your frontend client
const allowedOrigin = process.env.CLIENT_URL || 'http://localhost:3000';

// ----------------------------------------------------
// GLOBAL MIDDLEWARES & LOGGING
// ----------------------------------------------------
// ⚡ Mount Morgan logger first to track absolutely everything
app.use(morgan('dev'));

// Middlewares
app.use(
  cors({
    origin: allowedOrigin,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'X-Requested-With'             // ⚡ The Magic Line: Explicitly allows your CSRF protection header
    ],
    credentials: true, // Allows cookies or authorization headers if you need them later
  })
);

app.use(express.json());
app.use(cookieParser() as any);
app.use(csrfGuard);

// API Routes
app.use('/api/auth', authRoutes); // Register auth routes
app.use('/api/auth', userRoutes);
app.use('/api/posts', postRoutes);

// Catch-all unhandled routes
app.use((req, res, next) => {
  res.status(404).json({ status: 'fail', message: 'Route not found' });
});

// Global Error Handler (Must be registered last)
app.use(errorHandler);

export default app;