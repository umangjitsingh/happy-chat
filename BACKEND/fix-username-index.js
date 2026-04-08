import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

async function fixUsernameIndex() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB");

        const db = mongoose.connection.db;
        const collection = db.collection("users");

        // Get all indexes
        const indexes = await collection.indexes();
        console.log("Current indexes:", indexes);

        // Drop the username_1 index
        try {
            await collection.dropIndex("username_1");
            console.log("Dropped username_1 index");
        } catch (error) {
            if (error.code === 27) {
                console.log("username_1 index does not exist");
            } else {
                throw error;
            }
        }

        // Recreate the index with proper sparse configuration
        await collection.createIndex(
            { username: 1 },
            { 
                unique: true, 
                sparse: true,
                name: "username_1"
            }
        );
        console.log("Recreated username_1 index with sparse: true");

        // Verify the index
        const updatedIndexes = await collection.indexes();
        console.log("Updated indexes:", updatedIndexes);

        console.log("Index fix completed successfully!");
        process.exit(0);
    } catch (error) {
        console.error("Error fixing index:", error);
        process.exit(1);
    }
}

fixUsernameIndex();
