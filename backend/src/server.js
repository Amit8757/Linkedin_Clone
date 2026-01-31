import dotenv from 'dotenv';
import { server } from './socket/socket.js';
import app from './app.js'; // This must be imported to register routes on the app
import connectDB from './config/db.js';

dotenv.config();

const PORT = process.env.PORT || 5001;

const startServer = async () => {
    try {
        await connectDB();
        server.listen(PORT, () => {
            console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
        });
    } catch (error) {
        console.error(`Error starting server: ${error.message}`);
        process.exit(1);
    }
};

startServer();
