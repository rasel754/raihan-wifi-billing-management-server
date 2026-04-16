import mongoose from 'mongoose';
import { env } from './env';

const connectDB = async () => {
    try {
        if (mongoose.connection.readyState >= 1) {
            return;
        }
        await mongoose.connect(env.DATABASE_URL, {
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
        });
        console.log('🛢 Database is connected successfully');
    } catch (err) {
        console.error('Failed to connect database', err);
        // Do not exit process in serverless environments
        if (env.NODE_ENV !== 'production') {
            process.exit(1);
        }
    }
};

export default connectDB;
