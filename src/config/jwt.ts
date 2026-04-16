import jwt, { JwtPayload } from 'jsonwebtoken';
import { env } from './env';

export const createToken = (payload: object): string => {
    return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
        expiresIn: env.JWT_ACCESS_EXPIRES as any,
    });
};

export const verifyToken = (token: string): JwtPayload | string => {
    return jwt.verify(token, env.JWT_ACCESS_SECRET);
};
