export class ApiError extends Error {
  constructor(
    public status: number,
    public message: string,
    public code?: string
  ) {
    super(message);
    this.name = 'ApiError';
    Object.setPrototypeOf(this, ApiError.prototype);
  }

  isRateLimit(): boolean {
    return this.status === 429;
  }

  isUnauthorized(): boolean {
    return this.status === 401;
  }

  isServerError(): boolean {
    return this.status >= 500;
  }

  isNotFound(): boolean {
    return this.status === 404;
  }
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  limit: number;
  offset: number;
  href: string;
  next: string | null;
  previous: string | null;
}

export interface ApiRequestConfig {
  headers?: Record<string, string>;
  retries?: number;
  timeout?: number;
}
