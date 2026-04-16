import { Schema, model, Document } from 'mongoose';
import { ENUMS } from '../../constants';

export interface IUser extends Document {
    name: string;
    phone: string;
    password?: string;
    role: string;
}

const userSchema = new Schema<IUser>(
    {
        name: { type: String, required: true },
        phone: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        role: {
            type: String,
            enum: Object.values(ENUMS.USER_ROLE),
            default: ENUMS.USER_ROLE.EMPLOYEE,
        },
    },
    {
        timestamps: true,
    }
);

export const User = model<IUser>('User', userSchema);
