const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

// Kết nối database
require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const twofaRoutes = require("./routes/twofaRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/2fa", twofaRoutes);

// Test API
app.get("/", (req, res) => {
  res.send("Secure Bank API Running");
});

module.exports = app;