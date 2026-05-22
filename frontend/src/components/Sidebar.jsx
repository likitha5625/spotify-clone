import { NavLink } from "react-router-dom";
import { FaBookOpen, FaHome, FaPlus, FaSearch, FaSpotify } from "react-icons/fa";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="logo">
        <FaSpotify />
        <span>Spotify</span>
      </div>

      <nav className="side-nav" aria-label="Main navigation">
        <NavLink to="/">
          <FaHome />
          Home
        </NavLink>
        <NavLink to="/search">
          <FaSearch />
          Search
        </NavLink>
        <NavLink to="/library">
          <FaBookOpen />
          Your Library
        </NavLink>
      </nav>

      <div className="library-box">
        <h3>Create your first playlist</h3>
        <p>Pick songs from Home or Search and build your own mix.</p>
        <NavLink to="/library" className="create-link">
          <FaPlus />
          Create playlist
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
