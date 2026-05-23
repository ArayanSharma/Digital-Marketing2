import mongoose from "mongoose";

/**
 * Contact Schema
 * Stores customer contact inquiries with validation
 */
const contactSchema = new mongoose.Schema(
  {
    // Customer's full name
    name: {
      type: String,
      required: [true, "Name is required"]
    },

    // Customer's mobile number (10-digit validation)
    mobile: {
      type: Number,
      required: [true, "Mobile number is required"],
      match: [/^[0-9]{10}$/, "Please provide a valid 10-digit mobile number"]
    },

    // Service interest
    service: {
      type: String,
      required: [true, "Service is required"]
    }
  },
  { timestamps: true }
);

const Contact = mongoose.model("Contact", contactSchema);

export default Contact;