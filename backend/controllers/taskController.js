const Task = require("../models/Task");

exports.getTasks = async (req, res) => {
  const tasks = await Task.find({ user: req.user.id });
  res.json(tasks);
};

exports.createTask = async (req, res) => {
  const { title, description, status } = req.body;

  const task = new Task({
    title,
    description,
    status,
    user: req.user.id
  });

  await task.save();
  res.json(task);
};

exports.updateTask = async (req, res) => {
  const { title, description, status } = req.body;

  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { title, description, status },
    { new: true }
  );

  res.json(task);
};

exports.deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ msg: "Tarea eliminada" });
};
