import Complaint from "../models/Complaint.js";

// @desc    Create complaint
// @route   POST /api/complaints
// @access  Private (Student)
export const createComplaint = async (req, res) => {
  try {
    const { title, description, college, department, category, priority } = req.body;

    // Validation
    if (!title || !description || !college || !department) {
      return res.status(400).json({
        success: false,
        message: "Title, description, college, and department are required",
      });
    }

    // Get image URLs from multer
    const images = req.files ? req.files.map((file) => file.path) : [];

    // Create complaint
    const complaint = await Complaint.create({
      title,
      description,
      college,
      department,
      category: category || "Other",
      priority: priority || "Medium",
      images,
      user: req.user.id,
      status: "Pending",
    });

    res.status(201).json({
      success: true,
      message: "Complaint created successfully",
      complaint,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get user complaints
// @route   GET /api/complaints/my
// @access  Private (Student)
export const getUserComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ user: req.user.id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      complaints,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete complaint
// @route   DELETE /api/complaints/:id
// @access  Private (Student)
export const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    // Check if user owns the complaint
    if (complaint.user.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this complaint",
      });
    }

    await Complaint.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Complaint deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get complaints statistics
// @route   GET /api/complaints/stats
// @access  Private
export const getComplaintStats = async (req, res) => {
  try {
    const userComplaints = await Complaint.find({ user: req.user.id });

    const stats = {
      total: userComplaints.length,
      pending: userComplaints.filter((c) => c.status === "Pending").length,
      inProgress: userComplaints.filter((c) => c.status === "In Progress").length,
      resolved: userComplaints.filter((c) => c.status === "Resolved").length,
      rejected: userComplaints.filter((c) => c.status === "Rejected").length,
    };

    res.status(200).json({
      success: true,
      stats,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
