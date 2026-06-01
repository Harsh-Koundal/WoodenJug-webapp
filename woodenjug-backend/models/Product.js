import mongoose from "mongoose";

const quantitySchema = new mongoose.Schema(
  {
    label: { type: String, required: true },      // e.g. "Case of 100"
    amount: { type: Number, required: true },     // e.g. 100
    price: { type: Number, required: true },      // price for this quantity
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    description: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true, // e.g. "THE MIDNIGHT COLLECTION", "CONSUMABLES"
    },

    subCategory: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

    gallery: {
      type: [String],
      default: [],
    },

    price: {
      type: Number,
      required: true,
    }, 

    formats: {
      type: [String], // e.g. ["Roll", "Sheet"]
      default: [],
    },

    quantities: {
      type: [quantitySchema],
      default: [],
    },


    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
