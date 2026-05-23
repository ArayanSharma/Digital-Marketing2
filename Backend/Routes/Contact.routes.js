import express from "express";
import { submitContact, submitReview } from "../Controllers/ContactController.js";

const router = express.Router();

// Contact submission endpoint
router.post("/contact", submitContact);

// Review submission endpoint
router.post("/review", submitReview);

export default router;