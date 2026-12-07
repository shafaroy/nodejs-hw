import { HttpError } from 'http-errors';
import multer from 'multer';

export const errorHandler = (err, req, res, _next) => {
  if (err instanceof multer.MulterError) {
    const statusCode = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;

    return res.status(statusCode).json({
      message: err.message,
    });
  }

  const statusCode = err instanceof HttpError ? err.statusCode : 500;
  const message =
    statusCode === 500 && !(err instanceof HttpError)
      ? 'Internal Server Error'
      : err.message;

  res.status(statusCode).json({ message });
};
