import { Router } from "express";
import CartItem from "../modules/cart.js";
import Product from "../modules/product.js";
import authMiddleware from "../authentication/userAuth.js";

const cartRouter = Router();
/* logging for particular routes
const router = express.Router();
import request Logger from "../library/log.js"; 
router.post('/', requstLogger, (req, res) => {}) */

//Add to Cart 
cartRouter.post("/add", authMiddleware, async (req, res, next) => {
    //const userId = req.userId;
    const { productId, name, price, quantity } = req.body;

    if (!productId || !name || !price || !quantity) {
        return res.status(400).json({ message: "all fields are required" });
    }

    try {
        //const product = await Product.findById(productId);
        const product = await Product.findOne({ productId: productId });
        if (!product) return res.status(404).json({ message: "Product not found", error});

        let existingItem = await CartItem.findOne({ productId });

        if (existingItem) {
            existingItem.quantity += quantity;
            await existingItem.save();
            return res.status(200).json({ message: "Quantity updated", item: existingItem });
        }

        const newCartItem = new CartItem({ productId, name, price, quantity });
        await newCartItem.save();

        res.status(201).json({ message: "Item added to cart", item: newCartItem });

    } catch (error) {
        next(error);
    }
});

//View User Cart 
cartRouter.get("/view", authMiddleware, async (req, res, next) => {
    try {
        //to check cart items belonging to the authenticated user
        const cartItems = await CartItem.find({ userId: req.userId })
         .populate("productId", "name price quantity"); 

        if (!cartItems || cartItems.length === 0) { 
            return res.json({ message: "Cart is empty", cart: [] }); 
        }

        res.status(200).json({ cart: cartItems });

    } catch (error) {
        next(error);
    }
});

//Update Cart Item  
cartRouter.put("/update/:id", authMiddleware, async (req, res, next) => {
    const { id: itemId } = req.params; 
    const { quantity } = req.body;

    if (typeof quantity !== 'number') {
        return res.status(400).json({ message: "Quantity must be a number" });
    }

    try {
        // Find the item by its ID AND verify it belongs to the logged-in user (req.userId)
        const updatedItem = await CartItem.findOneAndUpdate(
            { 
                _id: itemId, 
                userId: req.userId
            },
            { quantity: quantity },
            { 
                new: true, // Return the document after update
                runValidators: true // Enforce schema-level validation (e.g., quantity min: 1)
            } 
        );

        // Handle case where item ID is valid but doesn't belong to the user, or ID is wrong.
        if (!updatedItem) {
            return res.status(404).json({ 
                message: "Item does not belong to the user." 
            });
        }

        res.status(200).json({ 
            message: "Cart item updated.", 
            item: updatedItem 
        });

    } catch (error) {
        //to Handle Mongoose validation errors (like 'Quantity must be at least 1')
        if (error.name === 'ValidationError') {
            return res.status(400).json({ message: error.message });
        }
        
        next(error); 
    }
});

//Remove item
cartRouter.delete("/remove/:id", authMiddleware, async (req, res, next) => {
    try {
       
        const removedItem = await CartItem.findOneAndDelete({
            _id: req.params.id,
            userId: req.userId
        });

        if (!removedItem) return res.status(404).json({ message: "Cart item not found" });

        res.status(200).json({ message: "Item removed", removedItem });

    } catch (error) {
        next(error)
    }
});

export default cartRouter;