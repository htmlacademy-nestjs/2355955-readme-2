import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { Response } from 'express';
import axios, { AxiosError } from 'axios';

const INTERNAL_SERVER_ERROR_MESSAGE = 'Internal server error';

@Catch()
export class AxiosExceptionFilter
  extends BaseExceptionFilter
  implements ExceptionFilter
{
  override catch(error: unknown, host: ArgumentsHost) {
    if (!axios.isAxiosError(error)) {
      super.catch(error, host);
      return;
    }

    const axiosError = error as AxiosError;
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status =
      axiosError.response?.status || HttpStatus.INTERNAL_SERVER_ERROR;
    const message =
      axiosError.response?.statusText || INTERNAL_SERVER_ERROR_MESSAGE;

    response.status(status).json({
      statusCode: status,
      message,
    });
  }
}
