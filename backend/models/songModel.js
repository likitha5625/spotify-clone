const db = require("../config/db");

const getSongs = async (search = "") => {
  const term = `%${search}%`;
  const [rows] = await db.execute(
    `SELECT id, title, artist, album, image, duration
     FROM songs
     WHERE title LIKE ? OR artist LIKE ? OR album LIKE ?
     ORDER BY title ASC`,
    [term, term, term]
  );
  return rows;
};

const getSongById = async (id) => {
  const [rows] = await db.execute(
    "SELECT id, title, artist, album, image, duration FROM songs WHERE id = ?",
    [id]
  );
  return rows[0];
};

module.exports = {
  getSongs,
  getSongById
};
