const express = require("express");
const { getLibrary, saveSong, unsaveSong } = require("../controllers/libraryController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getLibrary);
router.post("/songs", protect, saveSong);
router.delete("/songs/:songId", protect, unsaveSong);

module.exports = router;
