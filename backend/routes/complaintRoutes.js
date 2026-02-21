import express from "express";
import {
  createComplaint,
  getUserComplaints,
  deleteComplaint,
  getComplaintStats,
} from "../controllers/complaintController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// @route   POST /api/complaints
router.post("/", authMiddleware, upload.array("images", 5), createComplaint);

// @route   GET /api/complaints/my
router.get("/my", authMiddleware, getUserComplaints);

// @route   GET /api/complaints/stats
router.get("/stats", authMiddleware, getComplaintStats);

// @route   DELETE /api/complaints/:id
router.delete("/:id", authMiddleware, deleteComplaint);

export default router;
