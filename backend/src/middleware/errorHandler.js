import { errorResponse } from '../utils/response.js';

export const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  if (err.name === 'PrismaClientKnownRequestError') {
    if (err.code === 'P2002') {
      return errorResponse(res, 'Duplicate entry. Record already exists.', 409);
    }
    if (err.code === 'P2025') {
      return errorResponse(res, 'Record not found', 404);
    }
  }

  if (err.name === 'ValidationError') {
    return errorResponse(res, 'Validation error', 400, err.errors);
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';

  return errorResponse(res, message, statusCode);
};

export const notFound = (req, res) => {
  return errorResponse(res, `Route ${req.originalUrl} not found`, 404);
};
