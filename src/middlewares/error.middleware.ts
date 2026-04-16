import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../utils/AppError';
import { env } from '../config/env';

type IGenericErrorMessage = {
    path: string | number;
    message: string;
};

export const globalErrorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    let statusCode = 500;
    let message = 'Something went wrong';
    let errorMessages: IGenericErrorMessage[] = [];

    if (err instanceof ZodError) {
        statusCode = 400;
        message = 'Validation Error';
        errorMessages = err.issues.map((issue) => ({
            path: issue.path[issue.path.length - 1] as string | number,
            message: issue.message,
        }));
    } else if (err?.name === 'ValidationError') {
        statusCode = 400;
        message = 'Validation Error';
        errorMessages = Object.values(err.errors).map((el: any) => ({
            path: el?.path,
            message: el?.message,
        }));
    } else if (err?.name === 'CastError') {
        statusCode = 400;
        message = 'Invalid ID';
        errorMessages = [
            {
                path: err.path,
                message: 'Invalid ID',
            },
        ];
    } else if (err?.code === 11000) {
        statusCode = 409;
        message = 'Duplicate Entry';
        errorMessages = [
            {
                path: '',
                message: err.message,
            },
        ];
    } else if (err instanceof AppError) {
        statusCode = err?.statusCode;
        message = err.message;
        errorMessages = err?.message ? [{ path: '', message: err?.message }] : [];
    } else if (err instanceof Error) {
        message = err?.message;
        errorMessages = err?.message ? [{ path: '', message: err?.message }] : [];
    }

    res.status(statusCode).json({
        success: false,
        message,
        errorMessages,
        stack: env.NODE_ENV !== 'production' ? err?.stack : undefined,
    });
};
