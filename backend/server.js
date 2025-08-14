import express from 'express';
import { connectDB } from './config/db.js';
import productRouter from './route/productRoute.js';
import dotenv from 'dotenv';

dotenv.config(); // allows us to use environment variables from .env file
const app = express();  //allows us to create an Express application
const PORT = process.env.PORT || 5000; // sets the port to the value in .env or defaults to 5000
app.use(express.json());    // allows us to accept and parse JSON request bodies req.body 

app.use("/api/products", productRouter); // mounts the productRouter on the /api/products path

app.listen(PORT, () => {
        connectDB();
        console.log(`Server is running on port http://localhost:${PORT} successfully`);
})
