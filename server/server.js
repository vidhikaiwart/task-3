const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const Todo = require("./models/Todo");

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.post("/tasks", async (req, res) => {
  const newTask = new Todo({
    text: req.body.text,
  });
  await newTask.save();
  res.json(newTask);
});

app.get("/tasks", async (req, res) => {
  const tasks = await Todo.find();
  res.json(tasks);
});

app.delete("/tasks/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
});

app.put("/tasks/:id", async (req, res) => {
  const task = await Todo.findById(req.params.id);
  task.completed = !task.completed;
  await task.save();
  res.json(task);
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});