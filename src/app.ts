import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import routes from './routes';
import { globalErrorHandler } from './middlewares/error.middleware';
import { notFound } from './middlewares/notFound';

import connectDB from './config/database';

const app: Application = express();

// Parsers
app.use(express.json());
app.use(cors());

// Ensure Database Connection for Serverless Environments
app.use(async (req, res, next) => {
    await connectDB();
    next();
});

// Application Routes
app.use('/api/v1', routes);

// Home route
app.get('/', (req: Request, res: Response) => {
    res.send('Welcome to the backend API');
});

// Global Error Handler
app.use(globalErrorHandler);

// Not Found Handler
app.use(notFound);

export default app;
