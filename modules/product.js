import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid'; // Used for generating unique IDs


const productSchema = new mongoose.Schema({
    productId: { type: String, unique: true,required: true, default: () => `PROD-${uuidv4()}`},
    name: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, default: 0, min: 1 },
}, 
{ timestamps: true });

const Product = mongoose.model('Product', productSchema);
export default Product; 