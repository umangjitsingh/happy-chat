import mongoose from "mongoose";
import UserModel from "../models/user.model.js";

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL, {
            // Production-optimized connection pool settings
            maxPoolSize: 10, // Maximum number of connections
            serverSelectionTimeoutMS: 5000, // Timeout for server selection
            socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
        })

        console.log("MongoDB connected:", conn.connection.name)
        // Handle connection events
        mongoose.connection.on('error', (err) => {
            console.error(`MongoDB connection error: ${err}`)
        })
        
        mongoose.connection.on('disconnected', () => {
            console.warn('MongoDB disconnected. Attempting to reconnect...')
        })
        
        return conn
    } 
    catch (error) {
        console.error(`Error connecting to MongoDB: ${error.message}`)
        process.exit(1) // Exit process with failure
    }
}

export default connectDB