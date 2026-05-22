import { useState } from "react";
import { FaCheck, FaHeart, FaMusic, FaPlus, FaRegHeart, FaTimes } from "react-icons/fa";
import api from "../api/axios.js";

const SongRow = ({ song, playlists = [], onSaved, onAddToPlaylist, onRemove, removable = false }) => {
  const [saving, setSaving] = useState(false);
  const [selectedPlaylist, setSelectedPlaylist] = useState("");
  const [message, setMessage] = useState("");

  const saveSong = async () => {
    setSaving(true);
    setMessage("");

    try {
      await api.post("/library/songs", { songId: song.id });
      setMessage("Saved");
      onSaved?.(song);
    } catch (error) {
      setMessage(error.response?.data?.message || "Try again");
    } finally {
      setSaving(false);
    }
  };

  const addToPlaylist = async (event) => {
    const playlistId = event.target.value;
    setSelectedPlaylist(playlistId);
    setMessage("");

    if (!playlistId) {
      return;
    }

    try {
      await api.post(`/playlists/mine/${playlistId}/songs`, { songId: song.id });
      setMessage("Added");
      onAddToPlaylist?.(song, playlistId);
    } catch (error) {
      setMessage(error.response?.data?.message || "Try again");
    }
  };

  return (
    <div className="song-row">
      <div className="song-index">
        <FaMusic />
      </div>

      <img src={song.image} alt={song.title} />

      <div className="song-title">
        <h3>{song.title}</h3>
        <p>{song.artist}</p>
      </div>

      <p className="song-album">{song.album}</p>

      <div className="song-actions">
        <button type="button" className="icon-action" onClick={saveSong} disabled={saving} aria-label="Add to library">
          {message === "Saved" ? <FaCheck /> : <FaRegHeart />}
        </button>

        <label className="playlist-select">
          <FaPlus />
          <select value={selectedPlaylist} onChange={addToPlaylist} aria-label={`Add ${song.title} to playlist`}>
            <option value="">Add to playlist</option>
            {playlists.map((playlist) => (
              <option key={playlist.id} value={playlist.id}>
                {playlist.title}
              </option>
            ))}
          </select>
        </label>

        {removable && (
          <button type="button" className="icon-action danger-action" onClick={() => onRemove?.(song.id)} aria-label="Remove song">
            <FaTimes />
          </button>
        )}
      </div>

      <span className="song-duration">{song.duration}</span>

      {message && (
        <span className={message === "Saved" || message === "Added" ? "row-message" : "row-message error"}>
          {message === "Saved" ? <FaHeart /> : null}
          {message}
        </span>
      )}
    </div>
  );
};

export default SongRow;
