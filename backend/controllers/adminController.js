import User from "../models/User.js";
import Project from "../models/Project.js";
import Application from "../models/Application.js";
import Review from "../models/Review.js";

// ==============================
// GET ALL USERS
// ==============================
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==============================
// BLOCK / UNBLOCK USER
// ==============================
export const toggleUserStatus = async (req, res) => {
  const { userId } = req.params;

  try {
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.isBlocked = !user.isBlocked;
    await user.save();

    res.json({
      message: `User ${user.isBlocked ? "blocked" : "unblocked"} successfully`,
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==============================
// GET ALL PROJECTS
// ==============================
export const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find()
      .populate("client", "name email")
      .populate("freelancer", "name email");

    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==============================
// DELETE PROJECT
// ==============================
export const adminDeleteProject = async (req, res) => {
  const { projectId } = req.params;

  try {
    const project = await Project.findByIdAndDelete(projectId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.json({ message: "Project deleted by admin" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==============================
// GET ALL REVIEWS
// ==============================
export const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("client", "name")
      .populate("freelancer", "name")
      .populate("project", "title");

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==============================
// DELETE REVIEW
// ==============================
export const adminDeleteReview = async (req, res) => {
  const { reviewId } = req.params;

  try {
    const review = await Review.findByIdAndDelete(reviewId);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    res.json({ message: "Review deleted by admin" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
