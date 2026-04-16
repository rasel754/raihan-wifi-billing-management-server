import { Request, Response, NextFunction } from 'express';
import { UserService } from './user.service';
import { MESSAGES } from '../../constants';

const createUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await UserService.createUser(req.body);
        res.status(201).json({ success: true, message: MESSAGES.SUCCESS.CREATED, data: result });
    } catch (error) {
        next(error);
    }
};

const getAllUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await UserService.getAllUsers();
        res.status(200).json({ success: true, message: MESSAGES.SUCCESS.FETCHED, data: result });
    } catch (error) {
        next(error);
    }
};

const updateUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await UserService.updateUser(req.params.id as string, req.body);
        res.status(200).json({ success: true, message: MESSAGES.SUCCESS.UPDATED, data: result });
    } catch (error) {
        next(error);
    }
};

const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await UserService.deleteUser(req.params.id as string);
        res.status(200).json({ success: true, message: MESSAGES.SUCCESS.DELETED, data: result });
    } catch (error) {
        next(error);
    }
};

export const UserController = {
    createUser,
    getAllUsers,
    updateUser,
    deleteUser,
};
