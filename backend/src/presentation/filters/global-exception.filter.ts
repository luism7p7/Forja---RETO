import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';

interface ErrorResponseBody {
  success: false;
  error: {
    code: string;
    message: string;
    details: unknown;
  };
  timestamp: string;
  path: string;
}

interface ResolvedException {
  status: number;
  code: string;
  message: string;
  details: unknown;
}

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const { status, code, message, details } =
      this.resolveException(exception);

    const body: ErrorResponseBody = {
      success: false,
      error: { code, message, details },
      timestamp: new Date().toISOString(),
      path: request.url,
    };

    response.status(status).json(body);
  }

  private resolveException(exception: unknown): ResolvedException {
    if (exception instanceof HttpException) {
      return this.resolveHttpException(exception);
    }

    if (exception instanceof Error) {
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        code: 'INTERNAL_SERVER_ERROR',
        message: exception.message,
        details: null,
      };
    }

    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Unexpected error',
      details: null,
    };
  }

  private resolveHttpException(exception: HttpException): ResolvedException {
    const status = exception.getStatus();
    const payload = exception.getResponse();

    if (typeof payload === 'string') {
      return {
        status,
        code: this.statusToCode(status),
        message: payload,
        details: null,
      };
    }

    const payloadObj = payload as Record<string, unknown>;
    const isValidationError = Array.isArray(payloadObj.message);

    return {
      status,
      code: this.statusToCode(status),
      message: isValidationError
        ? 'Validation failed'
        : ((payloadObj.message as string) ?? exception.message),
      details: isValidationError ? payloadObj.message : null,
    };
  }

  private statusToCode(status: number): string {
    return HttpStatus[status] ?? 'HTTP_EXCEPTION';
  }
}
