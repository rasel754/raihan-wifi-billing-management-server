import app from './app';
import { env } from './config/env';
import connectDB from './config/database';

async function main() {
    try {
        await connectDB();

        app.listen(env.PORT, () => {
            console.log(`Application listening on port ${env.PORT}`);
        });
    } catch (err) {
        console.error('Failed to connect database', err);
    }
}

main();
