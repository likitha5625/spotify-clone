import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import api from "../api/axios.js";
import AppLayout from "../components/AppLayout.jsx";
import SongRow from "../components/SongRow.jsx";

const Search = () => {
  const [query, setQuery] = useState("");
  const [songs, setSongs] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadSearch = async () => {
      setLoading(true);
      setError("");

      try {
        const [songResponse, playlistResponse] = await Promise.all([
          api.get("/songs", { params: { search: query } }),
          api.get("/playlists/mine")
        ]);
        setSongs(songResponse.data.songs);
        setPlaylists(playlistResponse.data.playlists);
      } catch {
        setError("Search is unavailable right now. Check the backend connection.");
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(loadSearch, 250);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <AppLayout>
      <section className="search-hero">
        <h1>Search</h1>
        <label className="search-box">
          <FaSearch />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="What do you want to listen to?"
            autoFocus
          />
        </label>
      </section>

      {error && <p className="status-text warning">{error}</p>}
      {loading && <p className="status-text">Searching...</p>}

      <section className="song-section">
        <div className="section-heading">
          <h2>{query ? `Results for "${query}"` : "Browse all songs"}</h2>
        </div>

        <div className="song-list">
          {songs.map((song) => (
            <SongRow key={song.id} song={song} playlists={playlists} />
          ))}
        </div>

        {!loading && songs.length === 0 && <p className="empty-state">No songs found.</p>}
      </section>
    </AppLayout>
  );
};

export default Search;
