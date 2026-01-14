import Review from "../models/Review.js";
import Project from "../models/Project.js";

// ==============================
// CLIENT CREATES REVIEW
// ==============================
export const createReview = async (req, res) => {
  const { projectId } = req.params;
  const { rating, comment } = req.body;

  try {
    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Only project owner
    if (project.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to review" });
    }

    if (project.status !== "completed") {
      return res.status(400).json({ message: "Project not completed yet" });
    }

    // Prevent duplicate review
    const alreadyReviewed = await Review.findOne({ project: projectId });
    if (alreadyReviewed) {
      return res.status(400).json({ message: "Review already submitted" });
    }

    const review = await Review.create({
      project: projectId,
      client: req.user._id,
      freelancer: project.freelancer,
      rating,
      comment,
    });

    res.status(201).json({
      message: "Review submitted successfully",
      review,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==============================
// GET REVIEWS FOR FREELANCER
// ==============================
export const getFreelancerReviews = async (req, res) => {
  const { freelancerId } = req.params;

  try {
    const reviews = await Review.find({ freelancer: freelancerId })
      .populate("client", "name")
      .populate("project", "title");

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
