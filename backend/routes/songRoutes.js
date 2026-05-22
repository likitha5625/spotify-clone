const express = require("express");
const { getSongsCatalog } = require("../controllers/songController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getSongsCatalog);

module.exports = router;
