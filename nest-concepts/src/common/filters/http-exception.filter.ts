import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from '@nestjs/common';
import { Request, Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();
    const body = exception.getResponse() as string | { message: string | string[] };

    response.status(status).json({
      statusCode: status,
      message: typeof body === 'string' ? body : body.message,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}
