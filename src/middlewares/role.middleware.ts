import { Request, Response, NextFunction } from 'express';

export const checkRole = (...requiredRoles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            const user = (req as any).user;

            if (!user) {
                return res.status(401).json({ success: false, message: 'You are not authenticated' });
            }

            if (requiredRoles.length && !requiredRoles.includes(user.role)) {
                return res.status(403).json({ success: false, message: 'Access forbidden' });
            }

            next();
        } catch (error) {
            next(error);
        }
    };
};
