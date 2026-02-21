import express from "express";
import { getAllComplaints, updateComplaintStatus } from "../controllers/adminController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// @route   GET /api/admin/complaints
router.get("/complaints", authMiddleware, roleMiddleware("admin"), getAllComplaints);

// @route   PATCH /api/admin/complaints/:id/status
router.patch("/complaints/:id/status", authMiddleware, roleMiddleware("admin"), updateComplaintStatus);

export default router;
