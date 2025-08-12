import express from "express";
import * as servicePriceController from "../controllers/servicePriceController.js";
import { adminAuth } from "../middlewares/auth.js";


const router = express.Router();

// Service Price routes (optional, for direct price management)
router.get("/service/:serviceId/price",adminAuth, servicePriceController.getServicePrice);
router.post("/service/:serviceId/price",adminAuth, servicePriceController.addServicePrice);
router.put("/service/:serviceId/price/:priceId",adminAuth, servicePriceController.updateServicePrice);
router.delete("/service/:serviceId/price/:priceId",adminAuth, servicePriceController.removeServicePrice);

export default router;