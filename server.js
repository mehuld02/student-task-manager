const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const DATA_FILE = "tasks.json";

// Read tasks
const readTasks = () => JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));

// Write tasks
const writeTasks = (tasks) =>
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));

// Get all tasks
app.get("/tasks", (req, res) => {
  res.json(readTasks());
});

// Add task
app.post("/tasks", (req, res) => {
  const tasks = readTasks();
  const newTask = {
    id: Date.now(),
    title: req.body.title,
  };
  tasks.push(newTask);
  writeTasks(tasks);
  res.json(newTask);
});

// Delete task
app.delete("/tasks/:id", (req, res) => {
  let tasks = readTasks();
  tasks = tasks.filter((task) => task.id != req.params.id);
  writeTasks(tasks);
  res.json({ message: "Task deleted" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
