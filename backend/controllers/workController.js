import Project from "../models/Project.js";

// ==============================
// FREELANCER SUBMITS WORK
// ==============================
export const submitWork = async (req, res) => {
  const { projectId } = req.params;
  const { submission } = req.body;

  try {
    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Only assigned freelancer can submit
    if (project.freelancer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to submit work" });
    }

    if (project.status !== "assigned") {
      return res.status(400).json({ message: "Project is not ready for submission" });
    }

    project.submission = submission;
    project.submittedAt = new Date();
    project.status = "submitted";

    await project.save();

    res.json({
      message: "Work submitted successfully",
      project,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==============================
// CLIENT MARKS PROJECT COMPLETED
// ==============================
export const completeProject = async (req, res) => {
  const { projectId } = req.params;

  try {
    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Only project owner can complete
    if (project.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to complete project" });
    }

    if (project.status !== "submitted") {
      return res.status(400).json({ message: "Project not yet submitted" });
    }

    project.status = "completed";
    project.completedAt = new Date();

    await project.save();

    res.json({
      message: "Project marked as completed",
      project,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
