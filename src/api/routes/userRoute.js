import express from "express";
import { login, createProfile, getProfile } from "../controllers/userController.js";
import { adminAuth } from "../middlewares/auth.js";

const router = express.Router();

router.post("/login", login);
router.post("/createProfile", createProfile);
router.get("/getProfile", adminAuth,getProfile);


export default router;