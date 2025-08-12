import express from "express";
import * as serviceController from "../controllers/serviceController.js";
import { adminAuth } from "../middlewares/auth.js";

const router = express.Router();


// Service routes
router.post("/category/:categoryId/service",adminAuth, serviceController.addService);
router.get("/category/:categoryId/services",adminAuth, serviceController.getServices);
router.put("/category/:categoryId/service/:serviceId",adminAuth, serviceController.updateService);
router.delete("/category/:categoryId/service/:serviceId",adminAuth, serviceController.removeService);

export default router;