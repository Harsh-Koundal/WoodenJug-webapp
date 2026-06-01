import express from "express";
import { contactMail } from "../controllers/contactController.js";

const router = express.Router();

router.post('/',contactMail);

export default router;