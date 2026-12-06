import mongoose from "mongoose";
console.log("URL exists:", !!process.env.MONGODB_URL);
console.log("URL prefix:", process.env.MONGODB_URL?.slice(0, 14));

const connectToDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("MongoDB connected successfully");

    } catch (error) {
        console.log("Database connection error:", error.message);
    }
};


export default connectToDB;