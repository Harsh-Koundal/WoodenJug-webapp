import express from "express";
import { paymentWebhook } from "../controllers/paymentController.js";
import { createOrder, getOrderById } from "../controllers/orderController.js";

const router = express.Router();

router.post(
  "/stripe/webhook",
  express.raw({ type: "application/json" }),
  paymentWebhook
);

router.post("/create",createOrder);
router.get("/:orderId",getOrderById)

export default router;
