
const db = require("../config/database");

const AssessmentModel = {
  create(userId, assessmentType, score, resultData) {
    const query = `
      INSERT INTO assessments
      (user_id, assessment_type, score, result_data)
      VALUES (?, ?, ?, ?)
    `;

    const result = db.prepare(query).run(
      userId,
      assessmentType,
      score,
      JSON.stringify(resultData)
    );

    return result.lastInsertRowid;
  },

  findByUserId(userId) {
    const query = `
      SELECT * FROM assessments
      WHERE user_id = ?
      ORDER BY completed_at DESC
    `;

    return db.prepare(query).all(userId);
  }
};

module.exports = AssessmentModel;
