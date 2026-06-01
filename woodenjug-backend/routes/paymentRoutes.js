import express from "express";
import { checkoutSession, paymentWebhook } from "../controllers/paymentController.js";

const router = express.Router();

router.post("/create-checkout-session",checkoutSession);

export default router;