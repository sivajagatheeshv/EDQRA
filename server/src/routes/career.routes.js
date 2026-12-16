
const express = require("express");
const router = express.Router();

const {
  getCareerProfile,
  createCareerProfile,
  updateCareerProfile
} = require("../controllers/careerController");

const verifyToken = require("../middleware/auth.middleware");

router.get("/", verifyToken, getCareerProfile);
router.post("/", verifyToken, createCareerProfile);
router.put("/", verifyToken, updateCareerProfile);

module.exports = router;
