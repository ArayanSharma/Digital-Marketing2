import mongoose from "mongoose";

/**
 * Review Schema
 * Stores customer reviews and feedback for services
 */
const reviewSchema = new mongoose.Schema(
  {
    // Customer's name
    name: {
      type: String,
      required: [true, "Name is required"]
    },

    // Customer's email address (unique, validated format)
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      match: [/\S+@\S+\.\S+/, "Please provide a valid email address"]
    },

    // Service being reviewed
    service: {
      type: String,
      required: [true, "Service is required"],
      enum: ["SEO", "Social Media Marketing", "PPC Advertising", "Web Development", "Content Marketing"]
    },

    // Review message/feedback
    message: {
      type: String,
      required: [true, "Message is required"]
    }
  },
  { timestamps: true }
);

const Review = mongoose.model("Review", reviewSchema);

export default Review;