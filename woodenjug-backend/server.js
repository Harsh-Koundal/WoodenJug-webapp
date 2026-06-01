import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";

import productRoutes from "./routes/productRoutes.js"
import orderRoutes from "./routes/orderRoutes.js"
import paymentRoutes from "./routes/paymentRoutes.js"
import { paymentWebhook } from "./controllers/paymentController.js";
import contactRoutes from "./routes/contactRoutes.js";
import enquiryRoutes from "./routes/enquiryRoutes.js"

dotenv.config();

const app = express();

app.set("trust proxy", 1);

const allowedOrigins = [
  "https://woodenjug.com",
  "https://api.woodenjug.com",
  "http://localhost:5173",
  "http://localhost:5025",
  "http://localhost:3020",
  "https://woodenjug.onrender.com",
  "https://woodenjug-backend.onrender.com"

];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.error("Blocked by CORS:", origin);
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  })
);

app.post("/webhook",express.raw({type:"application/json"}),paymentWebhook);

app.use(express.json());


//Routes
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/contact",contactRoutes);
app.use("/api/enquiry",enquiryRoutes);

mongoose
  .connect(process.env.DB_URI)
  .then(async () => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.error("MongoDB Error:", err.message);
    process.exit(1);
  });

const PORT = process.env.PORT || 5020;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
