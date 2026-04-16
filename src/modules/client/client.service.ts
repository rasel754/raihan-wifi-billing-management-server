import { Client, IClient } from './client.model';
import { calculatePagination } from '../../utils/pagination';

const createClient = async (payload: IClient): Promise<IClient | null> => {
    const result = await Client.create(payload);
    return result;
};

const getAllClients = async (query: any) => {
    const { searchTerm, ...paginationOptions } = query;
    const { page, limit, skip, sortBy, sortOrder } = calculatePagination(paginationOptions);

    const andConditions = [];

    if (searchTerm) {
        andConditions.push({
            $or: [
                { name: { $regex: searchTerm as string, $options: 'i' } },
                { phone: { $regex: searchTerm as string, $options: 'i' } },
            ],
        });
    }

    const sortConditions: any = { [sortBy]: sortOrder };
    const whereConditions = andConditions.length > 0 ? { $and: andConditions } : {};

    const result = await Client.find(whereConditions)
        .sort(sortConditions)
        .skip(skip)
        .limit(limit);

    const total = await Client.countDocuments(whereConditions);

    return {
        meta: {
            page,
            limit,
            total,
        },
        data: result,
    };
};

const updateClient = async (id: string, payload: Partial<IClient>): Promise<IClient | null> => {
    const result = await Client.findByIdAndUpdate(id, payload, { new: true });
    return result;
};

const deleteClient = async (id: string): Promise<IClient | null> => {
    const result = await Client.findByIdAndDelete(id);
    return result;
};

const searchClient = async (searchTerm: string): Promise<IClient[]> => {
    if (!searchTerm) return [];
    const result = await Client.find({
        $or: [
            { name: { $regex: searchTerm, $options: 'i' } },
            { phone: { $regex: searchTerm, $options: 'i' } },
        ],
    });
    return result;
};

const addBillingMonth = async (clientId: string, payload: { month: string; status?: string }): Promise<IClient | null> => {
    const client = await Client.findById(clientId);
    if (!client) throw new Error('Client not found');

    const monthExists = client.billingMonths.some(b => b.month === payload.month);
    if (monthExists) throw new Error('Billing month already exists');

    client.billingMonths.push(payload as any);
    return await client.save();
};

const updateBillingStatus = async (clientId: string, month: string, status: string): Promise<IClient | null> => {
    const client = await Client.findOneAndUpdate(
        { _id: clientId, 'billingMonths.month': month },
        { $set: { 'billingMonths.$.status': status } },
        { new: true }
    );
    if (!client) throw new Error('Client or billing month not found');
    return client;
};

export const ClientService = {
    createClient,
    getAllClients,
    updateClient,
    deleteClient,
    searchClient,
    addBillingMonth,
    updateBillingStatus,
};
