import type { ApiError } from '../types';

export function normalizeApiError(error: any): ApiError {
  if (error?.response?.data) {
    const data = error.response.data;
    return {
      code: data.code || 'UNKNOWN_SERVER_ERROR',
      message: data.message || 'An unexpected server error occurred.',
      details: data.details || undefined,
      statusCode: error.response.status || 500,
    };
  }

  if (error?.request) {
    return {
      code: 'NETWORK_ERROR',
      message: 'Network error. Please check your internet connection.',
      statusCode: 0,
    };
  }

  return {
    code: 'CLIENT_ERROR',
    message: error?.message || 'An unhandled application error occurred.',
    statusCode: 500,
  };
}
