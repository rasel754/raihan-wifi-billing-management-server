import { Request, Response, NextFunction } from 'express';
import { ClientService } from './client.service';
import { MESSAGES } from '../../constants';

const createClient = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await ClientService.createClient(req.body);
        res.status(201).json({ success: true, message: MESSAGES.SUCCESS.CREATED, data: result });
    } catch (error) {
        next(error);
    }
};

const getAllClients = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await ClientService.getAllClients(req.query);
        res.status(200).json({ success: true, message: MESSAGES.SUCCESS.FETCHED, meta: result.meta, data: result.data });
    } catch (error) {
        next(error);
    }
};

const updateClient = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await ClientService.updateClient(req.params.id as string, req.body);
        res.status(200).json({ success: true, message: MESSAGES.SUCCESS.UPDATED, data: result });
    } catch (error) {
        next(error);
    }
};

const deleteClient = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await ClientService.deleteClient(req.params.id as string);
        res.status(200).json({ success: true, message: MESSAGES.SUCCESS.DELETED, data: result });
    } catch (error) {
        next(error);
    }
};

const searchClient = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { term } = req.query;
        const result = await ClientService.searchClient(term as string);
        res.status(200).json({ success: true, message: MESSAGES.SUCCESS.FETCHED, data: result });
    } catch (error) {
        next(error);
    }
};

const addBillingMonth = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await ClientService.addBillingMonth(req.params.id as string, req.body);
        res.status(200).json({ success: true, message: MESSAGES.SUCCESS.UPDATED, data: result });
    } catch (error: any) {
        if (error.message === 'Client not found' || error.message === 'Billing month already exists') {
            res.status(400).json({ success: false, message: error.message });
            return;
        }
        next(error);
    }
};

const updateBillingStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id, month } = req.params;
        const { status } = req.body;
        const result = await ClientService.updateBillingStatus(id as string, month as string, status as string);
        res.status(200).json({ success: true, message: MESSAGES.SUCCESS.UPDATED, data: result });
    } catch (error: any) {
        if (error.message === 'Client or billing month not found') {
            res.status(400).json({ success: false, message: error.message });
            return;
        }
        next(error);
    }
};

export const ClientController = {
    createClient,
    getAllClients,
    updateClient,
    deleteClient,
    searchClient,
    addBillingMonth,
    updateBillingStatus,
};
