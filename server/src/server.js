
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const db = require("./config/database");

const healthRoutes = require("./routes/health.routes");
const authRoutes = require("./routes/auth.routes");
const educationRoutes = require("./routes/education.routes");
const careerRoutes = require("./routes/career.routes");
const assessmentRoutes = require("./routes/assessment.routes");
const decisionRoutes = require("./routes/decision.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/education", educationRoutes);
app.use("/api/career", careerRoutes);
app.use("/api/assessment", assessmentRoutes);
app.use("/api/decision", decisionRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`EDQRA server running on http://localhost:${PORT}`);
});
