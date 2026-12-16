
const db = require("../config/database");

const AssessmentSessionModel = {
  create(sessionId, userId, questions, expiresAt) {
    const query = `
      INSERT INTO assessment_sessions
      (session_id, user_id, questions_data, expires_at)
      VALUES (?, ?, ?, ?)
    `;

    db.prepare(query).run(
      sessionId,
      userId,
      JSON.stringify(questions),
      expiresAt
    );
  },

  findById(sessionId, userId) {
    const query = `
      SELECT * FROM assessment_sessions
      WHERE session_id = ?
      AND user_id = ?
      AND expires_at > datetime('now')
    `;

    const session = db.prepare(query).get(sessionId, userId);

    if (!session) return null;

    return {
      ...session,
      questions: JSON.parse(session.questions_data),
    };
  },

  delete(sessionId) {
    const query = `
      DELETE FROM assessment_sessions
      WHERE session_id = ?
    `;

    return db.prepare(query).run(sessionId);
  },

  deleteExpired() {
    return db.prepare(`
      DELETE FROM assessment_sessions
      WHERE expires_at <= datetime('now')
    `).run();
  },
};

module.exports = AssessmentSessionModel;
