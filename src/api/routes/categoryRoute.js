import express from "express";
import * as categoryController from "../controllers/categoryController.js";
import * as serviceController from "../controllers/serviceController.js";
import * as servicePriceController from "../controllers/servicePriceController.js";

const router = express.Router();

// Category routes
router.post("/category", categoryController.addCategory);
router.get("/categories", categoryController.getCategories);
router.put("/category/:categoryId", categoryController.updateCategory);
router.delete("/category/:categoryId", categoryController.removeCategory);

// Service routes
router.post("/category/:categoryId/service", serviceController.addService);
router.get("/category/:categoryId/services", serviceController.getServices);
router.put("/category/:categoryId/service/:serviceId", serviceController.updateService);
router.delete("/category/:categoryId/service/:serviceId", serviceController.removeService);

// Service Price routes (optional, for direct price management)
router.get("/service/:serviceId/price", servicePriceController.getServicePrice);
router.post("/service/:serviceId/price", servicePriceController.addServicePrice);
router.put("/service/:serviceId/price/:priceId", servicePriceController.updateServicePrice);
router.delete("/service/:serviceId/price/:priceId", servicePriceController.removeServicePrice);

export default router;