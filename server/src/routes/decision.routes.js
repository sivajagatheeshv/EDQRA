
const express = require("express");
const router = express.Router();

const {
  getDecisionAnalysis
} = require("../controllers/decisionController");

const verifyToken = require("../middleware/auth.middleware");

router.get("/", verifyToken, getDecisionAnalysis);

module.exports = router;
