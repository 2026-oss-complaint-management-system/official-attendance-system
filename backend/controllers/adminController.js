import Complaint from "../models/Complaint.js";

// @desc    Get all complaints
// @route   GET /api/admin/complaints
// @access  Private (Admin)
export const getAllComplaints = async (req, res) => {
  try {
    const { status, college } = req.query;

    // Build filter object
    const filter = {};
    if (status) filter.status = status;
    if (college) filter.college = college;

    const complaints = await Complaint.find(filter)
      .populate("user", "name email college department")
      .sort({ createdAt: -1 });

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

// @desc    Update complaint status
// @route   PATCH /api/admin/complaints/:id/status
// @access  Private (Admin)
export const updateComplaintStatus = async (req, res) => {
  try {
    const { status } = req.body;

    // Validation
    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status is required",
      });
    }

    // Valid status values
    const validStatus = ["Pending", "In Progress", "Resolved", "Rejected"];
    if (!validStatus.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Status must be one of: ${validStatus.join(", ")}`,
      });
    }

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate("user", "name email");

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Complaint status updated successfully",
      complaint,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
