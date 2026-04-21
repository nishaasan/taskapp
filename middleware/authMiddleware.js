// middleware/authMiddleware.js
import jwt from "jsonwebtoken"

const JWT_SECRET = "your_secret_key" // same as in authRoutes.js

const protect = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token, access denied" })
    }

    const token = authHeader.split(" ")[1]
    const decoded = jwt.verify(token, JWT_SECRET)

    req.user = decoded // { id: user._id }
    next()
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token" })
  }
}

export default protect