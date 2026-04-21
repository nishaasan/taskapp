import express from "express"
import mongoose from "mongoose"
import cors from "cors"

import authRoutes from "./routes/authRoutes.js"
import taskRoutes from "./routes/taskRoutes.js"

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/taskDB")
.then(() => console.log("MongoDB connected"))

app.use("/api/auth", authRoutes)
app.use("/api/tasks", taskRoutes)

app.listen(3000, () => console.log("Server running"))