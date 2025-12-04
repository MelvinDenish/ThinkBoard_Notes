import express from "express"
import notesRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors"
//const express = require("express");

const app = express();
dotenv.config();

await connectDB();

app.use(cors({
    origin:"http://localhost:5173"
}));
app.use(express.json());
app.use(rateLimiter);
app.use("/api/notes", notesRoutes);
const PORT  = process.env.PORT;

app.listen(PORT , ()=>{
    console.log(`App started at port ${PORT}`);
})