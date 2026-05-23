
import Contact from "../Models/Contact.js";
import Review from "../Models/Review.js";


export const Contactus = async (req, res) => {
    try {
        const { name, mobile, service } = req.body;

        const ContactExits = await Contact.findOne({ mobile });
        if (ContactExits) {
            return res.status(409).json({
                success: false,
                error: "Contact with this mobile number already exists"
            });
        }

        const Contact = await Contact.create({name,mobile,service,});
        res.status(201).json({
            success: true,
            message: "Contact created successfully",
            Contact
        });

    } catch (error) {
        console.error("Error creating contact:", error);
        res.status(500).json({ 
            success: false,
            message: "Server Error" 
        });
    }
}

export const Reviews = async (req, res) => {
    try {
        const { name, email, service, message } = req.body;

        const Review = await Review.create({ name, email, service, message });
        res.status(201).json({
            success: true,
            message: "Review created successfully",
            Review
        });
        
    }
    catch (error) {
        console.error("Error creating review:", error);
        res.status(500).json({ 
            success: false,
            message: "Server Error" 
        });
    }};
