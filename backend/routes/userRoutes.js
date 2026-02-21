import express from "express";
import { getUserProfile, updateUserProfile } from "../controllers/userController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// @route   GET /api/users/profile
router.get("/profile", authMiddleware, getUserProfile);

// @route   PUT /api/users/profile/update
router.put("/profile/update", authMiddleware, updateUserProfile);

export default router;
