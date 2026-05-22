const {
  addSongToPlaylist,
  createUserPlaylist,
  getAllPlaylists,
  getUserPlaylistById,
  getUserPlaylistSongs,
  getUserPlaylists,
  removeSongFromPlaylist
} = require("../models/playlistModel");
const { getSongById } = require("../models/songModel");

const getPlaylists = async (req, res, next) => {
  try {
    const playlists = await getAllPlaylists();
    res.json({ playlists });
  } catch (error) {
    next(error);
  }
};

const getMyPlaylists = async (req, res, next) => {
  try {
    const playlists = await getUserPlaylists(req.user.id);
    res.json({ playlists });
  } catch (error) {
    next(error);
  }
};

const createPlaylist = async (req, res, next) => {
  try {
    const { title, image } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Playlist title is required" });
    }

    const playlist = await createUserPlaylist({
      userId: req.user.id,
      title: title.trim(),
      image:
        image ||
        "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80"
    });

    return res.status(201).json({ message: "Playlist created", playlist });
  } catch (error) {
    return next(error);
  }
};

const getPlaylistDetails = async (req, res, next) => {
  try {
    const playlist = await getUserPlaylistById(req.params.id, req.user.id);

    if (!playlist) {
      return res.status(404).json({ message: "Playlist not found" });
    }

    const songs = await getUserPlaylistSongs(req.params.id, req.user.id);
    return res.json({ playlist, songs });
  } catch (error) {
    return next(error);
  }
};

const addSong = async (req, res, next) => {
  try {
    const { songId } = req.body;

    if (!songId) {
      return res.status(400).json({ message: "Song id is required" });
    }

    const song = await getSongById(songId);

    if (!song) {
      return res.status(404).json({ message: "Song not found" });
    }

    const added = await addSongToPlaylist(req.params.id, req.user.id, songId);

    if (!added) {
      return res.status(404).json({ message: "Playlist not found" });
    }

    return res.status(201).json({ message: "Song added to playlist", song });
  } catch (error) {
    return next(error);
  }
};

const removeSong = async (req, res, next) => {
  try {
    const removed = await removeSongFromPlaylist(req.params.id, req.user.id, req.params.songId);

    if (!removed) {
      return res.status(404).json({ message: "Playlist not found" });
    }

    return res.json({ message: "Song removed from playlist" });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getPlaylists,
  getMyPlaylists,
  createPlaylist,
  getPlaylistDetails,
  addSong,
  removeSong
};
