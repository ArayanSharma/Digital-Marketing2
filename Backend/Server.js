// Load environment variables first
import dotenv from "dotenv";
dotenv.config();

// Core dependencies
import express from "express";
import cors from "cors";

// Database and routes
import connectDB from "./Config/connectDb.js";
import contactRoutes from "./Routes/Contact.routes.js";

// Initialize Express app
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Initialize database connection
connectDB();

// API Routes
app.use("/api/contact", contactRoutes);
app.use("/api/review", contactRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✓ Server is running on port ${PORT}`);
});


