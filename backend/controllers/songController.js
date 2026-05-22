const { getSongs } = require("../models/songModel");

const getSongsCatalog = async (req, res, next) => {
  try {
    const songs = await getSongs(req.query.search || "");
    res.json({ songs });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSongsCatalog
};
