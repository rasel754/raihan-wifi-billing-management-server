import { Request, Response, NextFunction } from 'express';
import { AuthService } from './auth.service';

const loginUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await AuthService.loginUser(req.body);
        res.status(200).json({
            success: true,
            message: 'User logged in successfully',
            data: result,
        });
    } catch (error: any) {
        res.status(401).json({
            success: false,
            message: error.message || 'Authentication failed',
        });
    }
};

export const AuthController = {
    loginUser,
};
