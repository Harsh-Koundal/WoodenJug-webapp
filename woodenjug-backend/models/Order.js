import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true },

    // USER DETAILS
    customer: {
      name: String,
      email: String,
      phone: String,
    },

    // BILLING DETAILS
    billing: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String,
    },

    // SHIPPING DETAILS
    shipping: {
      name: String,
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String,
    },

    // CART ITEMS
    items: [
      {
        _id: String,
        name: String,
        price: Number,
        quantity: Number,
        option: String,
        image: String,
      }
    ],

    // PRICING
    subtotal: Number,
    discount: Number,
    tax: Number,
    shippingCost: Number,
    total: { type: Number, required: true },

    // STATUS HANDLING
    status: {
      type: String,
      enum: [
        "pending",
        "awaiting_payment",
        "paid",
        "processing",
        "shipped",
        "completed",
        "cancelled"
      ],
      default: "awaiting_payment"
    },

    paidAmount: { type: Number, default: 0 },

    paymentMethod: { type: String, default: "stripe" },

    emailSent: { type: Boolean, default: false },

    notes: String,
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
