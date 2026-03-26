const express = require("express");
const {
  createNote,
  getNotes,
  updateNote,
  deleteNote,
} = require("../controllers/noteController");

const protect = require("../middlewares/authMiddleware");

const router = express.Router();

// Create Note
router.post("/", protect, createNote);

// Get All Notes of Logged-in User
router.get("/", protect, getNotes);

// Update Note
router.put("/:id", protect, updateNote);

// Delete Note
router.delete("/:id", protect, deleteNote);

module.exports = router;