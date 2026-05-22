const db = require("../config/db");

const getLibrarySongs = async (userId) => {
  const [rows] = await db.execute(
    `SELECT s.id, s.title, s.artist, s.album, s.image, s.duration
     FROM user_library ul
     JOIN songs s ON s.id = ul.song_id
     WHERE ul.user_id = ?
     ORDER BY ul.created_at DESC`,
    [userId]
  );
  return rows;
};

const addSongToLibrary = async (userId, songId) => {
  await db.execute("INSERT IGNORE INTO user_library (user_id, song_id) VALUES (?, ?)", [userId, songId]);
};

const removeSongFromLibrary = async (userId, songId) => {
  await db.execute("DELETE FROM user_library WHERE user_id = ? AND song_id = ?", [userId, songId]);
};

module.exports = {
  getLibrarySongs,
  addSongToLibrary,
  removeSongFromLibrary
};
