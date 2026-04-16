import { Schema, model, Document } from 'mongoose';
import { ENUM_BILL_STATUS } from '../../constants';

interface IBillingMonth {
    month: string;
    status: string;
}

export interface IClient extends Document {
    name: string;
    phone: string;
    holding: string;
    cardNumber: string;
    billingMonths: IBillingMonth[];
}

const billingMonthSchema = new Schema<IBillingMonth>(
    {
        month: { type: String, required: true },
        status: {
            type: String,
            enum: Object.values(ENUM_BILL_STATUS),
            default: ENUM_BILL_STATUS.DUE,
        },
    },
    { _id: false }
);

const clientSchema = new Schema<IClient>(
    {
        name: { type: String, required: true },
        phone: { type: String, required: true, unique: true },
        holding: { type: String, required: true },
        cardNumber: { type: String, required: true },
        billingMonths: [billingMonthSchema],
    },
    {
        timestamps: true,
    }
);

export const Client = model<IClient>('Client', clientSchema);
