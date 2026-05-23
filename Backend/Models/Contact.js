import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"]
  },

  mobile: {

    type: Number,
    required: [true, "Mobile number is required"],
    match: [/^[0-9]{10}$/, "Please provide a valid 10-digit mobile number"],
  },

  service: {
    type: String,
    required: [true, "Service is required"],
    
  },
}, { timestamps: true });

const Contact = mongoose.model("Contact", contactSchema);

export default Contact;