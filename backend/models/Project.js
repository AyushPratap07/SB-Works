import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    // =========================
    // BASIC PROJECT DETAILS
    // =========================
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    budget: {
      type: Number,
      required: true,
    },

    // =========================
    // PROJECT STATUS FLOW
    // open → assigned → submitted → completed
    // =========================
    status: {
      type: String,
      enum: ["open", "assigned", "submitted", "completed"],
      default: "open",
    },

    // =========================
    // RELATIONSHIPS
    // =========================
    // Client who created the project
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Freelancer assigned after acceptance
    freelancer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    // =========================
    // WORK SUBMISSION
    // =========================
    submission: {
      type: String, // GitHub link / Drive link / text
      default: null,
    },

    submittedAt: {
      type: Date,
      default: null,
    },

    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true, // createdAt & updatedAt
  }
);

const Project = mongoose.model("Project", projectSchema);

export default Project;
