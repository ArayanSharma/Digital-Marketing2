import express from "express";
import { Contactus , Reviews} from "../Controllers/ContactController.js";

const router = express.Router();

router.post("/contact", Contactus);
router.post("/review", Reviews);

export default router;