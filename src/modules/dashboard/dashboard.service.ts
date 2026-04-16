import { Client } from '../client/client.model';
import { ENUM_BILL_STATUS } from '../../constants';

const getDashboardStats = async () => {
    const totalClients = await Client.countDocuments();

    const monthlySummary = await Client.aggregate([
        { $unwind: '$billingMonths' },
        {
            $group: {
                _id: '$billingMonths.month',
                totalPaid: {
                    $sum: { $cond: [{ $eq: ['$billingMonths.status', ENUM_BILL_STATUS.PAID] }, 1, 0] }
                },
                totalDue: {
                    $sum: { $cond: [{ $eq: ['$billingMonths.status', ENUM_BILL_STATUS.DUE] }, 1, 0] }
                }
            }
        },
        {
            $project: {
                _id: 0,
                month: '$_id',
                totalPaid: 1,
                totalDue: 1,
            }
        },
        {
            $sort: { month: -1 }
        }
    ]);

    return {
        totalClients,
        monthlySummary
    };
};

export const DashboardService = {
    getDashboardStats,
};
