import { Request, Response, NextFunction } from 'express';

export const notFound = (req: Request, res: Response, next: NextFunction) => {
    return res.status(404).json({
        success: false,
        message: 'Not Found',
        error: {
            path: req.originalUrl,
            message: 'Your requested path is not found',
        },
    });
};
