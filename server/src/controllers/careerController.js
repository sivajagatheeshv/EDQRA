
const CareerModel = require("../models/careerModel");

const getCareerProfile = (req, res) => {
  try {
    const profile = CareerModel.findByUserId(req.user.userId);

    return res.status(200).json({
      success: true,
      profile: profile || null
    });
  } catch (error) {
    console.error("Get career profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve career profile."
    });
  }
};

const createCareerProfile = (req, res) => {
  try {
    const { careerInterest, preferredIndustry, experienceLevel } = req.body;

    if (!careerInterest || !preferredIndustry || !experienceLevel) {
      return res.status(400).json({
        success: false,
        message: "All career profile fields are required."
      });
    }

    const userId = req.user.userId;

    const existingProfile = CareerModel.findByUserId(userId);

    if (existingProfile) {
      return res.status(409).json({
        success: false,
        message: "Career profile already exists. Use update instead."
      });
    }

    const profileId = CareerModel.create(
      userId,
      careerInterest,
      preferredIndustry,
      experienceLevel
    );

    return res.status(201).json({
      success: true,
      message: "Career profile created successfully.",
      profileId
    });
  } catch (error) {
    console.error("Create career profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create career profile."
    });
  }
};

const updateCareerProfile = (req, res) => {
  try {
    const { careerInterest, preferredIndustry, experienceLevel } = req.body;

    if (!careerInterest || !preferredIndustry || !experienceLevel) {
      return res.status(400).json({
        success: false,
        message: "All career profile fields are required."
      });
    }

    const userId = req.user.userId;

    const existingProfile = CareerModel.findByUserId(userId);

    if (!existingProfile) {
      return res.status(404).json({
        success: false,
        message: "Career profile not found. Create one first."
      });
    }

    CareerModel.update(
      userId,
      careerInterest,
      preferredIndustry,
      experienceLevel
    );

    return res.status(200).json({
      success: true,
      message: "Career profile updated successfully."
    });
  } catch (error) {
    console.error("Update career profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update career profile."
    });
  }
};

module.exports = {
  getCareerProfile,
  createCareerProfile,
  updateCareerProfile
};
