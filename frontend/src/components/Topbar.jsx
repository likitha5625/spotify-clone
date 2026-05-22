import { FaChevronLeft, FaChevronRight, FaUserCircle } from "react-icons/fa";
import { useAuth } from "../context/AuthContext.jsx";

const Topbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="topbar">
      <div className="nav-buttons">
        <button type="button" aria-label="Back">
          <FaChevronLeft />
        </button>
        <button type="button" aria-label="Forward">
          <FaChevronRight />
        </button>
      </div>

      <div className="topbar-actions">
        <span className="user-pill">
          <FaUserCircle />
          {user?.name || "Listener"}
        </span>
        <button type="button" className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  );
};

export default Topbar;
