import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios.js";
import AppLayout from "../components/AppLayout.jsx";
import SongRow from "../components/SongRow.jsx";

const PlaylistDetails = () => {
  const { id } = useParams();
  const [playlist, setPlaylist] = useState(null);
  const [songs, setSongs] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadPlaylist = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [detailsResponse, playlistsResponse] = await Promise.all([
        api.get(`/playlists/mine/${id}`),
        api.get("/playlists/mine")
      ]);
      setPlaylist(detailsResponse.data.playlist);
      setSongs(detailsResponse.data.songs);
      setPlaylists(playlistsResponse.data.playlists);
    } catch {
      setError("Could not load this playlist.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadPlaylist();
  }, [loadPlaylist]);

  const removeSong = async (songId) => {
    await api.delete(`/playlists/mine/${id}/songs/${songId}`);
    setSongs((current) => current.filter((song) => song.id !== songId));
  };

  return (
    <AppLayout>
      {playlist && (
        <section className="playlist-hero">
          <img src={playlist.image} alt={playlist.title} />
          <div>
            <p className="eyebrow">Playlist</p>
            <h1>{playlist.title}</h1>
            <p>{songs.length} songs</p>
          </div>
        </section>
      )}

      {error && <p className="status-text warning">{error}</p>}
      {loading && <p className="status-text">Loading playlist...</p>}

      <section className="song-section">
        <div className="section-heading">
          <h2>Songs</h2>
        </div>

        {songs.length === 0 ? (
          <p className="empty-state">Add songs from Home or Search to fill this playlist.</p>
        ) : (
          <div className="song-list">
            {songs.map((song) => (
              <SongRow key={song.id} song={song} playlists={playlists} removable onRemove={removeSong} />
            ))}
          </div>
        )}
      </section>
    </AppLayout>
  );
};

export default PlaylistDetails;
