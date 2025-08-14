import express from 'express'; 
import {getProduct, getProductById, createProduct,updateProduct, deleteProduct } from '../controllers/productController.js';

const productRouter = express.Router();

productRouter.get("/", getProduct);
productRouter.post("/", createProduct);
productRouter.delete("/:id", deleteProduct);
productRouter.put("/:id", updateProduct);
productRouter.get("/:id", getProductById);

export default productRouter;