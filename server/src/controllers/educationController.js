
const EducationModel = require("../models/educationModel");

const EducationController = {
  createProfile(req, res) {
    try {
      const { currentLevel, fieldOfInterest, academicGoal } = req.body;
      const userId = req.user.userId;

      if (!currentLevel || !fieldOfInterest || !academicGoal) {
        return res.status(400).json({
          success: false,
          message: "All education profile fields are required."
        });
      }

      const existingProfile = EducationModel.findByUserId(userId);

      if (existingProfile) {
        return res.status(409).json({
          success: false,
          message: "Education profile already exists. Please update it."
        });
      }

      const profileId = EducationModel.create(
        userId,
        currentLevel,
        fieldOfInterest,
        academicGoal
      );

      return res.status(201).json({
        success: true,
        message: "Education profile created successfully.",
        profileId
      });

    } catch (error) {
      console.error("Education profile creation error:", error.message);

      return res.status(500).json({
        success: false,
        message: "Failed to create education profile."
      });
    }
  },

  getProfile(req, res) {
    try {
      const profile = EducationModel.findByUserId(req.user.userId);

      return res.status(200).json({
        success: true,
        profile: profile || null
      });

    } catch (error) {
      console.error("Education profile retrieval error:", error.message);

      return res.status(500).json({
        success: false,
        message: "Failed to retrieve education profile."
      });
    }
  },

  updateProfile(req, res) {
    try {
      const { currentLevel, fieldOfInterest, academicGoal } = req.body;
      const userId = req.user.userId;

      if (!currentLevel || !fieldOfInterest || !academicGoal) {
        return res.status(400).json({
          success: false,
          message: "All education profile fields are required."
        });
      }

      const existingProfile = EducationModel.findByUserId(userId);

      if (!existingProfile) {
        return res.status(404).json({
          success: false,
          message: "Education profile not found."
        });
      }

      EducationModel.update(
        userId,
        currentLevel,
        fieldOfInterest,
        academicGoal
      );

      return res.status(200).json({
        success: true,
        message: "Education profile updated successfully."
      });

    } catch (error) {
      console.error("Education profile update error:", error.message);

      return res.status(500).json({
        success: false,
        message: "Failed to update education profile."
      });
    }
  }
};

module.exports = EducationController;
