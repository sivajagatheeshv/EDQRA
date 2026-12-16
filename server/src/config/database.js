
const Database = require("better-sqlite3");
const fs = require("fs");
const path = require("path");

const dbPath = process.env.EDQRA_DB_PATH
  ? path.resolve(process.env.EDQRA_DB_PATH)
  : path.resolve(__dirname, "../../edqra.db");

const db = new Database(dbPath);

db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

const schemaPath = path.join(__dirname, "schema.sql");
const schema = fs.readFileSync(schemaPath, "utf8");

db.exec(schema);

if (typeof db.prepare !== "function") {
  throw new Error("EDQRA database initialization failed.");
}

console.log("EDQRA SQLite database connected successfully.");
console.log("EDQRA database schema initialized successfully.");

module.exports = db;
