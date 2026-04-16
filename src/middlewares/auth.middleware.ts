import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../config/jwt';
import { JwtPayload } from 'jsonwebtoken';

export const auth = () => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            let token = req.headers.authorization;

            if (!token) {
                return res.status(401).json({ success: false, message: 'You are not authorized' });
            }

            if (token.startsWith('Bearer ')) {
                token = token.split(' ')[1];
            }

            const verifiedUser = verifyToken(token) as JwtPayload;

            // Attach user to request
            (req as any).user = verifiedUser;
            next();
        } catch (error) {
            next(error);
        }
    };
};
