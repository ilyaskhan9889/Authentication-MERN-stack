import express from "express";
import { connectDB } from "./db/connectDB.js";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json()); 
app.use("/api/auth", authRoutes);
app.listen(port, () => {
  connectDB();
  console.log(`Server is running on port ${port}`);
});
