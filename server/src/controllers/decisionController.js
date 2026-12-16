
const EducationModel = require("../models/educationModel");
const CareerModel = require("../models/careerModel");
const AssessmentModel = require("../models/assessmentModel");
const DecisionEngine = require("../services/decisionEngine");

const getDecisionAnalysis = (req, res) => {
  try {
    const userId = req.user.userId;

    // Retrieve the student's saved profiles
    const educationProfile = EducationModel.findByUserId(userId);
    const careerProfile = CareerModel.findByUserId(userId);

    // Retrieve the student's assessment history
    const assessments = AssessmentModel.findByUserId(userId);

    // Use the most recent assessment
    const latestAssessment = assessments[0] || null;

    // Calculate career-specific readiness
    const analysis = DecisionEngine.calculateReadiness(
      educationProfile,
      careerProfile,
      latestAssessment
    );

    if (!analysis.success) {
      return res.status(400).json(analysis);
    }

    return res.status(200).json({
      success: true,
      message: "Decision analysis generated successfully.",
      analysis,
    });

  } catch (error) {
    console.error("Decision analysis error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to generate decision analysis.",
    });
  }
};

module.exports = { getDecisionAnalysis };
