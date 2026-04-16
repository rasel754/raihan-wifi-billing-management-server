import { z } from 'zod';
import { ENUM_BILL_STATUS } from '../../constants';

const billingMonthZodSchema = z.object({
    month: z.string().min(1, 'Month is required'),
    status: z.enum([...Object.values(ENUM_BILL_STATUS)] as [string, ...string[]]).optional(),
});

const createClientZodSchema = z.object({
    body: z.object({
        name: z.string().min(1, 'Name is required'),
        phone: z.string().min(1, 'Phone is required'),
        holding: z.string().min(1, 'Holding is required'),
        cardNumber: z.string().min(1, 'Card Number is required'),
        billingMonths: z.array(billingMonthZodSchema).optional(),
    }),
});

const updateClientZodSchema = z.object({
    body: z.object({
        name: z.string().optional(),
        phone: z.string().optional(),
        holding: z.string().optional(),
        cardNumber: z.string().optional(),
        billingMonths: z.array(billingMonthZodSchema).optional(),
    }),
});

const addBillingMonthZodSchema = z.object({
    body: z.object({
        month: z.string().min(1, 'Month is required'),
        status: z.enum([...Object.values(ENUM_BILL_STATUS)] as [string, ...string[]]).optional(),
    }),
});

const updateBillingStatusZodSchema = z.object({
    body: z.object({
        status: z.enum([...Object.values(ENUM_BILL_STATUS)] as [string, ...string[]]),
    }),
});

export const ClientValidation = {
    createClientZodSchema,
    updateClientZodSchema,
    addBillingMonthZodSchema,
    updateBillingStatusZodSchema,
};
