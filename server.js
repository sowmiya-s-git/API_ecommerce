import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import requestLogger from'./library/log.js';
import errorHandler from'./library/errorhandler.js';
import connectDB from './config/database.js';
import authRouter from './routes/userRoutes.js';
import productRouter from "./routes/productRoutes.js";
import cartRouter from "./routes/cartRoutes.js";
import  apiLimiter from './authentication/rateLimit';

connectDB(); // connect to MongoDB


const app = express();
app.use(express.json());
//app.use(requestLogger); - global logging

// Apply general limit to all /api/ routes
app.use('/api/', apiLimiter);
app.use('/api/cart', requestLogger, cartRouter) //Logging for a particular API
app.use('/api/auth', requestLogger, authRouter)
app.use('/api/product', requestLogger, productRouter)

console.log("JWT_SECRET:", process.env.JWT_SECRET);

/* app.use("/api/product", productRouter);
app.use('/api/auth', authRouter);
app.use('/api/cart', cartRouter); */


//to Handle 404 Not Found if no route matches
app.use((req, res, next) => {
    const error = new Error(`Not Found - ${req.originalUrl}`);
    error.statusCode = 404;
    next(error); // Pass it to the error handler
});


app.use(errorHandler);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
