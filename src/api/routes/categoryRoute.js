import express from "express";
import * as categoryController from "../controllers/categoryController.js";
import { adminAuth } from "../middlewares/auth.js";


const router = express.Router();

// Category routes
router.post("/category",adminAuth, categoryController.addCategory);
router.get("/categories",adminAuth, categoryController.getCategories);
router.put("/category/:categoryId",adminAuth, categoryController.updateCategory);
router.delete("/category/:categoryId",adminAuth, categoryController.removeCategory);


export default router;