import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const connectDB = async () => {
    try {
        // Attempt to connect to the MongoDB database
        const conn = await mongoose.connect(process.env.MONGO_URI);

        // Log a success message if the connection is established
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        // Log any errors that occur during connection and exit the process
        console.error(`Error connecting to MongoDB: ${error.message}`);
        process.exit(1); // Exit with a failure code
    }
};

export default connectDB;
