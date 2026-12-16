
const db = require("../config/database");

const CareerModel = {
  create(userId, careerInterest, preferredIndustry, experienceLevel) {
    const query = `
      INSERT INTO career_profiles
      (user_id, career_interest, preferred_industry, experience_level)
      VALUES (?, ?, ?, ?)
    `;

    const result = db.prepare(query).run(
      userId,
      careerInterest,
      preferredIndustry,
      experienceLevel
    );

    return result.lastInsertRowid;
  },

  findByUserId(userId) {
    const query = `
      SELECT * FROM career_profiles
      WHERE user_id = ?
    `;

    return db.prepare(query).get(userId);
  },

  update(userId, careerInterest, preferredIndustry, experienceLevel) {
    const query = `
      UPDATE career_profiles
      SET career_interest = ?,
          preferred_industry = ?,
          experience_level = ?
      WHERE user_id = ?
    `;

    return db.prepare(query).run(
      careerInterest,
      preferredIndustry,
      experienceLevel,
      userId
    );
  }
};

module.exports = CareerModel;
