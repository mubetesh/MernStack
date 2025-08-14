import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    }
}, {
    timestamps: true // shows createdAt and updatedAt fields
}); // allows us to create and manage products in the database

const Product = mongoose.model("Product", productSchema); // allows us to create and manage products in the database
export default Product;
