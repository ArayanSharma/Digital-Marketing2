import mongoose from 'mongoose';

/**
 * Initialize MongoDB database connection
 * Connects to the database using the MONGO_URI environment variable
 */
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✓ MongoDB connected successfully');
  } catch (error) {
    console.error('✗ MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

export default connectDB;

