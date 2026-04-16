import { z } from 'zod';
import { ENUMS } from '../../constants';

const createUserZodSchema = z.object({
    body: z.object({
        name: z.string().min(1, 'Name is required'),
        phone: z.string().min(1, 'Phone is required'),
        password: z.string().min(1, 'Password is required'),
        role: z.enum([...Object.values(ENUMS.USER_ROLE)] as [string, ...string[]]).optional().default(ENUMS.USER_ROLE.EMPLOYEE),
    }),
});

const updateUserZodSchema = z.object({
    body: z.object({
        name: z.string().optional(),
        phone: z.string().optional(),
        password: z.string().optional(),
        role: z.enum([...Object.values(ENUMS.USER_ROLE)] as [string, ...string[]]).optional(),
    }),
});

export const UserValidation = {
    createUserZodSchema,
    updateUserZodSchema,
};
