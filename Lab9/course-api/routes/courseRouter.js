const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

/** Send a 400 for bad input, 500 for anything else. */
function sendError(res, err) {
  if (err.name === "CastError" || err.name === "ValidationError") {
    return res.status(400).json({ error: err.message });
  }
  res.status(500).json({ error: err.message });
}

// GET /courses - list all courses
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find();
    res.status(200).json(courses);
  } catch (err) {
    sendError(res, err);
  }
});

// GET /courses/:id - get one course
router.get("/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ error: "Course not found" });
    res.status(200).json(course);
  } catch (err) {
    sendError(res, err);
  }
});

// POST /courses - create a course
router.post("/", async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (err) {
    sendError(res, err);
  }
});

// PUT /courses/:id - update a course
router.put("/:id", async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!course) return res.status(404).json({ error: "Course not found" });
    res.status(200).json(course);
  } catch (err) {
    sendError(res, err);
  }
});

// DELETE /courses/:id - delete a course
router.delete("/:id", async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ error: "Course not found" });
    res.status(200).json(course);
  } catch (err) {
    sendError(res, err);
  }
});

module.exports = router;
