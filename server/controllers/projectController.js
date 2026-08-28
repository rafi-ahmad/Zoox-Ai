import Project from "../models/Project.js";

export const getProjects = async (req, res) => {
  const projects = await Project.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(projects);
};

export const createProject = async (req, res) => {
  const { name, tasksTotal, dueDate } = req.body;
  const project = await Project.create({
    user: req.user._id,
    name,
    tasksTotal: tasksTotal || 0,
    dueDate,
  });
  res.status(201).json(project);
};

export const updateProject = async (req, res) => {
  const project = await Project.findOne({ _id: req.params.id, user: req.user._id });
  if (!project) return res.status(404).json({ message: "Project not found" });

  Object.assign(project, req.body);
  await project.save();
  res.json(project);
};

export const deleteProject = async (req, res) => {
  const project = await Project.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!project) return res.status(404).json({ message: "Project not found" });
  res.json({ message: "Project deleted" });
};
