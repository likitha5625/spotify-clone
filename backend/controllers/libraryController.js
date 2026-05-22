const { addSongToLibrary, getLibrarySongs, removeSongFromLibrary } = require("../models/libraryModel");
const { getSongById } = require("../models/songModel");

const getLibrary = async (req, res, next) => {
  try {
    const songs = await getLibrarySongs(req.user.id);
    res.json({ songs });
  } catch (error) {
    next(error);
  }
};

const saveSong = async (req, res, next) => {
  try {
    const { songId } = req.body;

    if (!songId) {
      return res.status(400).json({ message: "Song id is required" });
    }

    const song = await getSongById(songId);

    if (!song) {
      return res.status(404).json({ message: "Song not found" });
    }

    await addSongToLibrary(req.user.id, songId);
    return res.status(201).json({ message: "Song added to your library", song });
  } catch (error) {
    return next(error);
  }
};

const unsaveSong = async (req, res, next) => {
  try {
    await removeSongFromLibrary(req.user.id, req.params.songId);
    return res.json({ message: "Song removed from your library" });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getLibrary,
  saveSong,
  unsaveSong
};
