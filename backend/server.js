import express from "express";
import dotenv from "dotenv";
dotenv.config();

import userRouter from "./routes/userRoutes.js"
import connectDB from "./config/DB.js"

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
connectDB();

app.use("/api",userRouter);

app.listen(PORT,()=>{
    console.log(`server running on ${PORT}`)
});