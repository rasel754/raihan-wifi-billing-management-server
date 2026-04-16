import { Request, Response, NextFunction } from 'express';
import { DashboardService } from './dashboard.service';
import { MESSAGES } from '../../constants';

const getDashboardStats = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await DashboardService.getDashboardStats();
        res.status(200).json({ success: true, message: MESSAGES.SUCCESS.FETCHED, data: result });
    } catch (error) {
        next(error);
    }
};

export const DashboardController = {
    getDashboardStats,
};
