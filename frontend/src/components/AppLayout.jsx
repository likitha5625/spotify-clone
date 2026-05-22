import MusicPlayer from "./MusicPlayer.jsx";
import Sidebar from "./Sidebar.jsx";
import Topbar from "./Topbar.jsx";

const AppLayout = ({ children }) => {
  return (
    <div className="app-shell">
      <Sidebar />

      <div className="main-shell">
        <Topbar />
        <main className="content">{children}</main>
      </div>

      <MusicPlayer />
    </div>
  );
};

export default AppLayout;
