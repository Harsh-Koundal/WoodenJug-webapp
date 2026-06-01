import mongoose from "mongoose";
import Product from "../models/Product.js";

export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({ isActive: true })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "failed to fetch products",
      error: err.message,
    });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    let product;

    // Case 1: MongoDB ObjectId
    if (mongoose.Types.ObjectId.isValid(id)) {
      product = await Product.findOne({
        _id: id,
        isActive: true,
      });
    }

    // Case 2: Slug fallback
    if (!product) {
      product = await Product.findOne({
        slug: id,
        isActive: true,
      });
    }

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (err) {
    console.error("error fetching product", err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch product",
      error: err.message,
    });
  }
};

export const getAllSearchedProducts = async (req, res) => {
  try {
    const { search } = req.query;

    const products = await Product.find({ isActive: true }).lean();

    if (!search) {
      return res.status(200).json({
        success: true,
        products,
      });
    }

    const regex = new RegExp(search, "i");

    const rankedProducts = products
      .map((product, idx) => {
        let score = 0;
        if (regex.test(product.name)) score += 5;
        if (regex.test(product.description)) score += 4;
        if (regex.test(product.slug)) score += 4;
        if (regex.test(product.category)) score += 3;
        if (regex.test(product.subCategory)) score += 2;

        return score > 0 ? { ...product, _score: score, _index: idx } : null;
      })
      .filter(Boolean)
      .sort((a, b) =>
        b._score === a._score ? a._index - b._index : b._score - a._score
      )
      .map(({ _score, _index, ...rest }) => rest);

    return res.status(200).json({
      success: true,
      products: rankedProducts,
    });
  } catch (err) {
    console.error("Error fetching products:", err);
    return res.status(500).json({
      success: false,
      message: "Error fetching products",
    });
  }
};