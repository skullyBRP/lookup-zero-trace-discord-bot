const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./data.db");

// tabel maken
db.run(`
CREATE TABLE IF NOT EXISTS user_info (
  user_id TEXT PRIMARY KEY,
  info TEXT
)
`);

module.exports = {
  setInfo: (userId, info) => {
    return new Promise((resolve, reject) => {
      db.run(
        "INSERT OR REPLACE INTO user_info (user_id, info) VALUES (?, ?)",
        [userId, info],
        err => {
          if (err) reject(err);
          else resolve();
        }
      );
    });
  },

  getInfo: (userId) => {
    return new Promise((resolve, reject) => {
      db.get(
        "SELECT info FROM user_info WHERE user_id = ?",
        [userId],
        (err, row) => {
          if (err) reject(err);
          else resolve(row ? row.info : null);
        }
      );
    });
  }
};