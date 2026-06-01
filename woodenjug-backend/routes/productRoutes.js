import express from "express";
import { getAllProducts, getAllSearchedProducts, getProductById } from "../controllers/productController.js";

const router = express.Router();

// get all products 
router.get("/",getAllProducts);

// get searched product 
router.get("/search",getAllSearchedProducts);

// get product by id
router.get('/:id',getProductById);


export default router