export interface ApiErrorBody {
  success: false;
  error: {
    code: string;
    message: string;
    details: unknown;
  };
  timestamp: string;
  path: string;
}

export class ApiError extends Error {
  readonly code: string;
  readonly status: number;
  readonly details: unknown;

  constructor(status: number, body: ApiErrorBody) {
    super(body.error.message);
    this.name = 'ApiError';
    this.status = status;
    this.code = body.error.code;
    this.details = body.error.details;
  }
}
