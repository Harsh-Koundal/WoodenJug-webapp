import Stripe from "stripe";
import Order from "../models/Order.js";
import { generateInvoicePDF } from "../utils/generateInvoicePDF.js";
import { sendOrderEmail } from "./mailController.js";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const checkoutSession = async (req, res) => {
  try {
    const { order } = req.body;

    if (!order) return res.status(400).json({ error: "Missing order details" });

    const frontendUrl = process.env.FRONTEND_URL;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      currency: "usd",

      line_items: order.items.map((item) => ({
        price_data: {
          currency: "usd",
          product_data: { name: item.name },
          unit_amount: Math.round(item.price *1.10* 100),
        },
        quantity: item.quantity,
      })),

      success_url: `${frontendUrl}/payment-success?orderId=${order.orderNumber}&amount=${order.total}&paymentId={CHECKOUT_SESSION_ID}`,
      cancel_url: `${frontendUrl}/order-invoice/${order.orderNumber}`,


      metadata: {
        orderId: order.orderNumber,
        customerEmail: order.customer?.email || "",
      }
    });

    return res.json({ url: session.url });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: error.message });
  }
};

export const paymentWebhook = async (req, res) => {
  try {
    const sig = req.headers["stripe-signature"];
    let event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,    
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      console.log("WEBHOOK SIGN ERROR:", err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      const orderNumber = session.metadata.orderId;

      const order = await Order.findOne({ orderNumber });
      if (!order) return res.status(200).send("OK");

      if (order.status !== "paid") {
        order.status = "paid";
        order.paidAmount = session.amount_total / 100;
        await order.save();
      }

      res.status(200).send("OK");

      process.nextTick(async () => {
    try {
      const pdfPath = await generateInvoicePDF(order);
      const sent = await sendOrderEmail(order, pdfPath);

      if (sent) {
        order.emailSent = true;
        await order.save();
        console.log("📩 Email sent and saved to DB");
      } else {
        console.log("⚠ Email failed to send (will retry later)");
      }
    } catch (e) {
      console.log("❌ Background error:", e.message);
    }
  });

      console.log(`✔ Order ${orderNumber} marked paid`);
    }

  } catch (err) {
    console.log("WEBHOOK BACKEND ERROR:", err);
    return res.status(500).send("Server Error");
  }
};
