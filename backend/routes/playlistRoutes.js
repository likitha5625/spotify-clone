const express = require("express");
const {
  addSong,
  createPlaylist,
  getMyPlaylists,
  getPlaylistDetails,
  getPlaylists,
  removeSong
} = require("../controllers/playlistController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getPlaylists);
router.get("/mine", protect, getMyPlaylists);
router.post("/mine", protect, createPlaylist);
router.get("/mine/:id", protect, getPlaylistDetails);
router.post("/mine/:id/songs", protect, addSong);
router.delete("/mine/:id/songs/:songId", protect, removeSong);

module.exports = router;
