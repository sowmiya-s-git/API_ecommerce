import mongoose from 'mongoose';
// const MONGO_URI = 'mongodb://localhost:27017/cart'; 
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/cart";

const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('MongoDB connection successful!');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
};

export default connectDB;