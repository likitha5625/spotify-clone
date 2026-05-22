import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import api from "../api/axios.js";
import AppLayout from "../components/AppLayout.jsx";
import PlaylistCard from "../components/PlaylistCard.jsx";
import SongRow from "../components/SongRow.jsx";

const Library = () => {
  const [songs, setSongs] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const loadLibrary = async () => {
    setLoading(true);
    setError("");

    try {
      const [libraryResponse, playlistResponse] = await Promise.all([api.get("/library"), api.get("/playlists/mine")]);
      setSongs(libraryResponse.data.songs);
      setPlaylists(playlistResponse.data.playlists);
    } catch {
      setError("Could not load your library. Check that the backend and MySQL are running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLibrary();
  }, []);

  const createPlaylist = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      const { data } = await api.post("/playlists/mine", { title });
      setPlaylists((current) => [data.playlist, ...current]);
      setTitle("");
      setMessage("Playlist created");
    } catch (err) {
      setError(err.response?.data?.message || "Could not create playlist.");
    }
  };

  const removeFromLibrary = async (songId) => {
    await api.delete(`/library/songs/${songId}`);
    setSongs((current) => current.filter((song) => song.id !== songId));
  };

  return (
    <AppLayout>
      <section className="library-hero">
        <div>
          <p className="eyebrow">Your Library</p>
          <h1>Saved songs and playlists</h1>
          <p>Keep your favorite tracks and personal mixes here.</p>
        </div>

        <form className="create-playlist-form" onSubmit={createPlaylist}>
          <label>
            Create playlist
            <span>
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="My playlist name"
                required
              />
              <button type="submit" aria-label="Create playlist">
                <FaPlus />
              </button>
            </span>
          </label>
        </form>
      </section>

      {error && <p className="status-text warning">{error}</p>}
      {message && <p className="status-text success">{message}</p>}
      {loading && <p className="status-text">Loading your library...</p>}

      <section className="playlist-section">
        <div className="section-heading">
          <h2>Your playlists</h2>
        </div>

        {playlists.length === 0 ? (
          <p className="empty-state">Create a playlist, then add songs from Home or Search.</p>
        ) : (
          <div className="playlist-grid">
            {playlists.map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} to={`/playlists/${playlist.id}`} />
            ))}
          </div>
        )}
      </section>

      <section className="song-section">
        <div className="section-heading">
          <h2>Liked songs</h2>
        </div>

        {songs.length === 0 ? (
          <p className="empty-state">Songs you save with the heart button will appear here.</p>
        ) : (
          <div className="song-list">
            {songs.map((song) => (
              <SongRow key={song.id} song={song} playlists={playlists} removable onRemove={removeFromLibrary} />
            ))}
          </div>
        )}
      </section>
    </AppLayout>
  );
};

export default Library;
