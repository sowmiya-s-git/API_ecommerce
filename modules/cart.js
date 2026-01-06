import mongoose from 'mongoose';

const ItemSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, default: 1 },
    addedAt: { type: Date, default: Date.now },
});

// Add a compound index for fast lookups by user and product
ItemSchema.index({ userId: 1, productId: 1 }, { unique: true });

const CartItem = mongoose.model('CartItem', ItemSchema);
export default CartItem;