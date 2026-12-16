
const express = require("express");

const router = express.Router();

const EducationController = require("../controllers/educationController");
const verifyToken = require("../middleware/auth.middleware");

// All education routes require authentication
router.use(verifyToken);

// Create education profile
router.post("/", EducationController.createProfile);

// Get education profile
router.get("/", EducationController.getProfile);

// Update education profile
router.put("/", EducationController.updateProfile);

module.exports = router;
