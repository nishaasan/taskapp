// routes/taskRoutes.js
import express from "express"
import Task from "../models/Task.js"
import protect from "../middleware/authMiddleware.js"

const router = express.Router()

// Get all tasks
router.get("/", protect, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id })
    res.status(200).json(tasks)
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message })
  }
})

// Create a task
router.post("/", protect, async (req, res) => {
  try {
    const { title, description } = req.body

    const task = new Task({
      title,
      description,
      user: req.user.id
    })

    await task.save()
    res.status(201).json(task)
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message })
  }
})

// Update a task
router.put("/:id", protect, async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id })

    if (!task) {
      return res.status(404).json({ message: "Task not found" })
    }

    const { title, description, completed } = req.body
    if (title !== undefined) task.title = title
    if (description !== undefined) task.description = description
    if (completed !== undefined) task.completed = completed

    await task.save()
    res.status(200).json(task)
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message })
  }
})

// Delete a task
router.delete("/:id", protect, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id })

    if (!task) {
      return res.status(404).json({ message: "Task not found" })
    }

    res.status(200).json({ message: "Task deleted" })
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message })
  }
})

export default router