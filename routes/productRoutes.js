import { Router } from "express";
import Product from "../modules/product.js";
import authMiddleware from "../authentication/userAuth.js";

const productRouter = Router();

//Create Product
productRouter.post("/create", authMiddleware, async (req, res, next) => {
  const { name, price, quantity } = req.body;
  const userId = req.userId;

  if (!name || !price || !quantity) {
    return res.status(400).json({ message: "All fields are required." });
  }

  try {
    const newProduct = new Product({
      name,
      price,
      quantity,
      createdBy: userId,
    });

    const createdProduct = await newProduct.save();
    res.status(201).json({
      message: "Product created successfully.",
      product: createdProduct,
    });
  } catch (error) {
   next(error);
  }
});

//Update Product 
productRouter.put("/update/:id", authMiddleware, async (req, res, next) => {
  const { id } = req.params;
  const { name, price, quantity } = req.body;
  const userId = req.userId;

  try {
    const product = await Product.findOne({ _id: id, createdBy: userId });

    if (!product) {
     const error = new Error("Product not found");
            error.statusCode = 404;
            return next(error);
    }

    if (name) product.name = name;
    if (price >= 0) product.price = price;
    if (quantity >= 0) product.quantity = quantity;

    const updatedProduct = await product.save();
    res.status(200).json({ message: "Product updated", updatedProduct });

  } catch (error) {
   next(error);
  }
});

//Delete Product
productRouter.delete("/delete/:id", authMiddleware, async (req, res, next) => {
  const { id } = req.params;
  const userId = req.userId;

  try {
    const product = await Product.findOneAndDelete({ _id: id, createdBy: userId });

    if (!product) {
      return res.status(404).json({ message: "Product not found or unauthorized" });
    }

    res.status(200).json({ message: "Product deleted successfully" });

  } catch (error) {
   next(error);
  }
});

// View All Product
productRouter.get("/all", async (req, res) => {
  try {
    const products = await Product.find({});
    if (!products.length) return res.json({ message: "No products found" });

    res.status(200).json({ products });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

export default productRouter;
