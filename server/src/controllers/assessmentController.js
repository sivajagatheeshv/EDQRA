
const { randomUUID } = require("crypto");

const AssessmentModel = require("../models/assessmentModel");
const AssessmentSessionModel = require("../models/assessmentSessionModel");
const EducationModel = require("../models/educationModel");
const CareerModel = require("../models/careerModel");

const {
  generateAdaptiveQuestions,
} = require("../services/adaptiveAssessmentService");

const CATEGORIES = [
  "Programming",
  "Mathematics",
  "Problem Solving",
  "Analytical Thinking",
];

// Generate personalised assessment questions
const generateAssessment = async (req, res) => {
  try {
    const userId = req.user.userId;

    const educationProfile = EducationModel.findByUserId(userId);
    const careerProfile = CareerModel.findByUserId(userId);

    if (!educationProfile || !careerProfile) {
      return res.status(400).json({
        success: false,
        message: "Please complete your education and career profiles first.",
      });
    }

    const questions = await generateAdaptiveQuestions({
      currentLevel: educationProfile.current_level,
      fieldOfInterest: educationProfile.field_of_interest,
      academicGoal: educationProfile.academic_goal,
      careerInterest: careerProfile.career_interest,
      preferredIndustry: careerProfile.preferred_industry,
      experienceLevel: careerProfile.experience_level,
    });

    const categoriesPresent = new Set(
      questions.map((question) => question.category)
    );

    if (!CATEGORIES.every((category) => categoriesPresent.has(category))) {
      return res.status(503).json({
        success: false,
        message: "AI generated an incomplete category distribution. Please try again.",
      });
    }

    const sessionId = randomUUID();

    const expiresAt = new Date(Date.now() + 30 * 60 * 1000)
      .toISOString()
      .replace("T", " ")
      .replace("Z", "");

    AssessmentSessionModel.create(
      sessionId,
      userId,
      questions,
      expiresAt
    );

    const safeQuestions = questions.map(
      ({ category, question, options }) => ({
        category,
        question,
        options,
      })
    );

    return res.status(200).json({
      success: true,
      message: "Personalised assessment generated successfully.",
      sessionId,
      totalQuestions: safeQuestions.length,
      questions: safeQuestions,
    });

  } catch (error) {
    console.error("Assessment generation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to generate your assessment. Please try again.",
    });
  }
};

// Submit and evaluate assessment
const submitAssessment = (req, res) => {
  try {
    const userId = req.user.userId;
    const { sessionId, answers } = req.body;

    if (
      typeof sessionId !== "string" ||
      !Array.isArray(answers) ||
      answers.length !== 10 ||
      !answers.every((answer) =>
        ["A", "B", "C", "D"].includes(answer)
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid assessment submission.",
      });
    }

    const session = AssessmentSessionModel.findById(
      sessionId,
      userId
    );

    if (!session) {
      return res.status(400).json({
        success: false,
        message: "Assessment session expired or invalid. Generate a new assessment.",
      });
    }

    const questions = session.questions;

    if (questions.length !== 10) {
      return res.status(400).json({
        success: false,
        message: "Invalid assessment question data.",
      });
    }

    const categoryScores = {};

    CATEGORIES.forEach((category) => {
      categoryScores[category] = {
        correct: 0,
        total: 0,
      };
    });

    let totalCorrect = 0;

    questions.forEach((question, index) => {
      const category = question.category;

      categoryScores[category].total++;

      if (answers[index] === question.correctAnswer) {
        totalCorrect++;
        categoryScores[category].correct++;
      }
    });

    const score = Math.round(
      (totalCorrect / questions.length) * 100
    );

    const strengths = [];
    const improvements = [];

    Object.entries(categoryScores).forEach(([category, result]) => {
      const percentage = Math.round(
        (result.correct / result.total) * 100
      );

      const categoryResult = {
        category,
        score: percentage,
        correct: result.correct,
        total: result.total,
      };

      if (percentage >= 70) {
        strengths.push(categoryResult);
      } else {
        improvements.push(categoryResult);
      }
    });

    const resultData = {
      totalQuestions: questions.length,
      correctAnswers: totalCorrect,
      categoryScores,
      strengths,
      improvements,
      readinessLevel:
        score >= 80 ? "Strong Foundation" :
        score >= 50 ? "Developing Foundation" :
        "Foundation Building",
    };

    const assessmentId = AssessmentModel.create(
      userId,
      "Adaptive Readiness",
      score,
      resultData
    );

    AssessmentSessionModel.delete(sessionId);

    return res.status(201).json({
      success: true,
      message: "Adaptive assessment completed successfully.",
      assessmentId,
      score,
      result: resultData,
    });

  } catch (error) {
    console.error("Assessment submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit assessment.",
    });
  }
};

// Retrieve assessment history
const getAssessmentHistory = (req, res) => {
  try {
    const assessments = AssessmentModel.findByUserId(
      req.user.userId
    );

    const history = assessments.map((assessment) => ({
      ...assessment,
      result_data: JSON.parse(assessment.result_data),
    }));

    return res.status(200).json({
      success: true,
      assessments: history,
    });

  } catch (error) {
    console.error("Assessment history error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve assessment history.",
    });
  }
};

module.exports = {
  generateAssessment,
  submitAssessment,
  getAssessmentHistory,
};
