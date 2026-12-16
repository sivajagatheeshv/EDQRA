
const express = require("express");
const router = express.Router();

const {
  generateAssessment,
  submitAssessment,
  getAssessmentHistory,
} = require("../controllers/assessmentController");

const verifyToken = require("../middleware/auth.middleware");

router.post("/generate", verifyToken, generateAssessment);
router.post("/submit", verifyToken, submitAssessment);
router.get("/history", verifyToken, getAssessmentHistory);

module.exports = router;
