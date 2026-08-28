import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    tasksDone: { type: Number, default: 0 },
    tasksTotal: { type: Number, default: 0 },
    dueDate: { type: Date },
    status: {
      type: String,
      enum: ["In Progress", "Review", "Completed"],
      default: "In Progress",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
