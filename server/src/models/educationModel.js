
const db = require("../config/database");

const EducationModel = {
  // Create education profile
  create(userId, currentLevel, fieldOfInterest, academicGoal) {
    const query = `
      INSERT INTO education_profiles
      (user_id, current_level, field_of_interest, academic_goal)
      VALUES (?, ?, ?, ?)
    `;

    const result = db.prepare(query).run(
      userId,
      currentLevel,
      fieldOfInterest,
      academicGoal
    );

    return result.lastInsertRowid;
  },

  // Find education profile by user ID
  findByUserId(userId) {
    const query = `
      SELECT * FROM education_profiles
      WHERE user_id = ?
    `;

    return db.prepare(query).get(userId);
  },

  // Update education profile
  update(userId, currentLevel, fieldOfInterest, academicGoal) {
    const query = `
      UPDATE education_profiles
      SET current_level = ?,
          field_of_interest = ?,
          academic_goal = ?
      WHERE user_id = ?
    `;

    return db.prepare(query).run(
      currentLevel,
      fieldOfInterest,
      academicGoal,
      userId
    );
  }
};

module.exports = EducationModel;
