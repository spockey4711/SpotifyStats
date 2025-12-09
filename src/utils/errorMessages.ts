import { ApiError } from '@/types';

export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.isUnauthorized()) {
      return 'Your session has expired. Please log in again.';
    }

    if (error.isRateLimit()) {
      return 'Too many requests. Please wait a moment and try again.';
    }

    if (error.isServerError()) {
      return 'Spotify servers are experiencing issues. Please try again later.';
    }

    if (error.isNotFound()) {
      return 'The requested resource was not found.';
    }

    return error.message || 'An unexpected error occurred.';
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'An unexpected error occurred.';
}

export function getShortErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.isUnauthorized()) return 'Session expired';
    if (error.isRateLimit()) return 'Rate limited';
    if (error.isServerError()) return 'Server error';
    if (error.isNotFound()) return 'Not found';
  }

  return 'Error occurred';
}
