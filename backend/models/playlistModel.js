const db = require("../config/db");

const getAllPlaylists = async () => {
  const [rows] = await db.execute("SELECT id, title, image FROM playlists ORDER BY id DESC");
  return rows;
};

const getUserPlaylists = async (userId) => {
  const [rows] = await db.execute(
    `SELECT up.id, up.title, up.image, COUNT(ps.song_id) AS songCount
     FROM user_playlists up
     LEFT JOIN playlist_songs ps ON ps.playlist_id = up.id
     WHERE up.user_id = ?
     GROUP BY up.id, up.title, up.image
     ORDER BY up.created_at DESC`,
    [userId]
  );
  return rows;
};

const createUserPlaylist = async ({ userId, title, image }) => {
  const [result] = await db.execute(
    "INSERT INTO user_playlists (user_id, title, image) VALUES (?, ?, ?)",
    [userId, title, image]
  );
  return {
    id: result.insertId,
    title,
    image,
    songCount: 0
  };
};

const getUserPlaylistById = async (playlistId, userId) => {
  const [rows] = await db.execute(
    `SELECT id, title, image
     FROM user_playlists
     WHERE id = ? AND user_id = ?`,
    [playlistId, userId]
  );
  return rows[0];
};

const getUserPlaylistSongs = async (playlistId, userId) => {
  const [rows] = await db.execute(
    `SELECT s.id, s.title, s.artist, s.album, s.image, s.duration
     FROM playlist_songs ps
     JOIN user_playlists up ON up.id = ps.playlist_id
     JOIN songs s ON s.id = ps.song_id
     WHERE ps.playlist_id = ? AND up.user_id = ?
     ORDER BY ps.created_at DESC`,
    [playlistId, userId]
  );
  return rows;
};

const addSongToPlaylist = async (playlistId, userId, songId) => {
  const playlist = await getUserPlaylistById(playlistId, userId);

  if (!playlist) {
    return false;
  }

  await db.execute("INSERT IGNORE INTO playlist_songs (playlist_id, song_id) VALUES (?, ?)", [playlistId, songId]);
  return true;
};

const removeSongFromPlaylist = async (playlistId, userId, songId) => {
  const playlist = await getUserPlaylistById(playlistId, userId);

  if (!playlist) {
    return false;
  }

  await db.execute("DELETE FROM playlist_songs WHERE playlist_id = ? AND song_id = ?", [playlistId, songId]);
  return true;
};

module.exports = {
  getAllPlaylists,
  getUserPlaylists,
  createUserPlaylist,
  getUserPlaylistById,
  getUserPlaylistSongs,
  addSongToPlaylist,
  removeSongFromPlaylist
};
