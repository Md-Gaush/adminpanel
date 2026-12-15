import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { CONN_DB } from "./db/db.js";
import postCategory from "./Routes/postCategoryRoutes.js";
import postCreate from './Routes/postRoute.js'
import product_category from './Routes/Product/productCategoryRoutes.js'
import brandRoutes from './Routes/brand/brandRouter.js'

dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: "https://a1frontend-nine.vercel.app",
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/post", postCategory);
app.use("/api/postCreate",postCreate)
app.use("/api/product_category",product_category)
app.use('/api/brand',brandRoutes)

// Port
const port = process.env.PORT || 5000;

// Server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  CONN_DB();
});