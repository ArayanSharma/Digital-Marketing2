import express from "express";
const app = express();
app.use(express.json());

import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
app.use(cors());

import connectDB from "./Config/connectDb.js";
import contactRoutes from "./Routes/Contact.routes.js";

connectDB();


app.use("/api/contact", contactRoutes);
app.use("/api/review", contactRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


