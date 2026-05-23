import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        match: [/\S+@\S+\.\S+/, "Please provide a valid email address"],
    },
    service: {
        type: String,
        required: [true, "Service is required"],
        enum: ["SEO", "Social Media Marketing", "PPC Advertising", "Web Development", "Content Marketing"],
    },
    message: {
        type: String,
        required: [true, "Message is required"],
    },
}, { timestamps: true });

const Review = mongoose.model("Review", reviewSchema);

export default Review;