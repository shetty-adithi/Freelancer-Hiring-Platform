const express = require('express');
const router = express.Router();
const Job = require('../models/Job');

// @route   POST /api/jobs
// @desc    Create a new job
// @access  Public
router.post('/', async (req, res) => {
  const { title, description } = req.body;

  console.log("Received Job Post:", req.body); // 🔍 Debug log

  if (!title || !description) {
    return res.status(400).json({ error: "Title and description are required." });
  }

  try {
    const job = new Job({ title, description });
    await job.save();
    console.log("Job saved to database:", job); // ✅ Confirmation log
    res.status(201).json(job);
  } catch (err) {
    console.error("Job creation failed:", err.message);
    res.status(500).json({ error: "Server error while saving job." });
  }
});

// @route   GET /api/jobs
// @desc    Get all jobs
// @access  Public
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (err) {
    console.error("Failed to fetch jobs:", err.message);
    res.status(500).json({ error: "Server error while fetching jobs." });
  }
});

module.exports = router;
