import { useEffect, useState } from "react";
import api from "../api/axios.js";
import AppLayout from "../components/AppLayout.jsx";
import PlaylistCard from "../components/PlaylistCard.jsx";
import SongRow from "../components/SongRow.jsx";

const Home = () => {
  const [playlists, setPlaylists] = useState([]);
  const [myPlaylists, setMyPlaylists] = useState([]);
  const [songs, setSongs] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadHome = async () => {
    setLoading(true);
    setError("");

    try {
      const [playlistResponse, myPlaylistResponse, songsResponse] = await Promise.all([
        api.get("/playlists"),
        api.get("/playlists/mine"),
        api.get("/songs")
      ]);

      setPlaylists(playlistResponse.data.playlists);
      setMyPlaylists(myPlaylistResponse.data.playlists);
      setSongs(songsResponse.data.songs.slice(0, 8));
    } catch {
      setError("Could not load Spotify data. Check that the backend and MySQL are running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHome();
  }, []);

  return (
    <AppLayout>
      <section className="greeting-band">
        <p className="eyebrow">Good evening</p>
        <h1>Find your sound</h1>
        <p>Save tracks, search the catalog, and build playlists from the songs below.</p>
      </section>

      {error && <p className="status-text warning">{error}</p>}
      {loading && <p className="status-text">Loading your Spotify clone...</p>}

      <section className="playlist-section">
        <div className="section-heading">
          <h2>Made for you</h2>
        </div>

        <div className="playlist-grid">
          {playlists.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      </section>

      {myPlaylists.length > 0 && (
        <section className="playlist-section">
          <div className="section-heading">
            <h2>Your playlists</h2>
          </div>

          <div className="playlist-grid">
            {myPlaylists.map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} to={`/playlists/${playlist.id}`} />
            ))}
          </div>
        </section>
      )}

      <section className="song-section">
        <div className="section-heading">
          <h2>Popular songs</h2>
        </div>

        <div className="song-list">
          {songs.map((song) => (
            <SongRow key={song.id} song={song} playlists={myPlaylists} />
          ))}
        </div>
      </section>
    </AppLayout>
  );
};

export default Home;
