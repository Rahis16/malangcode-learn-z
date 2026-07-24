import { Request, Response, NextFunction } from 'express';

export class AppError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
    Object.setPrototypeOf(this, this.constructor.prototype);
  }
}

export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const message = err.message || 'Internal Server Error';

  // ⚡ Only print massive stack traces for real 500 server crashes
  if (statusCode === 500) {
    console.error(`❌ [CRITICAL 500] - ${message}`, err.stack);
  } else {
    // Expected client actions (like visiting pages logged out) print as simple warning lines
    console.warn(`⚠️ [Client Event ${statusCode}] - ${message} on ${req.method} ${req.originalUrl}`);
  }

  res.status(statusCode).json({
    status: 'error',
    statusCode,
    message,
  });
};