import express from "express";
import { addProduct, deleteProduct, getProductById, getProducts, updateProduct } from "../controller/product.controller.js";
import upload from "../middleware/multer.js";

const ProductRouter = express.Router();

ProductRouter.route("/")
.get(getProducts)
.post(upload.single("image"),addProduct)

ProductRouter.route("/:id")
.get(getProductById)
.put(upload.single("image"),updateProduct)
.delete(deleteProduct)   

export default ProductRouter;