const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Default Route
app.get("/", (req, res) => {
  res.send(" Notes Maker Backend Running...");
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

module.exports = app;