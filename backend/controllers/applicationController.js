import Application from "../models/Application.js";
import Project from "../models/Project.js";
import mongoose from "mongoose";

/**
 * Freelancer applies to a project
 */
export const applyToProject = async (req, res) => {
  const { proposal, bidAmount } = req.body;
  const projectId = req.params.projectId;

  if (!mongoose.Types.ObjectId.isValid(projectId)) {
    return res.status(400).json({ message: "Invalid project ID" });
  }

  try {
    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    if (project.status !== "open") {
      return res.status(400).json({ message: "Project is not open for applications" });
    }

    const alreadyApplied = await Application.findOne({
      project: projectId,
      freelancer: req.user._id,
    });

    if (alreadyApplied) {
      return res.status(400).json({ message: "You already applied to this project" });
    }

    const application = await Application.create({
      project: projectId,
      freelancer: req.user._id,
      proposal,
      bidAmount,
    });

    res.status(201).json({
      message: "Application submitted successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Client views all applications for a project
 */
export const getApplicationsForProject = async (req, res) => {
  const projectId = req.params.projectId;

  try {
    const applications = await Application.find({ project: projectId })
      .populate("freelancer", "name email");

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Client accepts an application
 */
export const acceptApplication = async (req, res) => {
  const { applicationId } = req.params;

  try {
    // 1️⃣ Find application
    const application = await Application.findById(applicationId);

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    // 2️⃣ Update application status
    application.status = "accepted";
    await application.save();

    // 3️⃣ Reject other applications for same project
    await Application.updateMany(
      { project: application.project, _id: { $ne: applicationId } },
      { status: "rejected" }
    );

    // 4️⃣ UPDATE existing project (DO NOT CREATE NEW)
    const project = await Project.findById(application.project);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    project.freelancer = application.freelancer;
    project.status = "assigned";

    await project.save(); // ✅ updates only

    res.json({
      message: "Application accepted and project assigned",
      project,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Client rejects an application
 */
export const rejectApplication = async (req, res) => {
  const { applicationId } = req.params;

  try {
    const application = await Application.findById(applicationId);

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    application.status = "rejected";
    await application.save();

    res.json({ message: "Application rejected" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
