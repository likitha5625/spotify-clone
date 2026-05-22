import { FaBackward, FaForward, FaPause, FaRandom, FaRedo } from "react-icons/fa";

const MusicPlayer = () => {
  return (
    <footer className="player">
      <div className="now-playing">
        <img
          src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=200&q=80"
          alt="Now playing cover"
        />
        <div>
          <h4>Midnight City</h4>
          <p>Neon Skyline</p>
        </div>
      </div>

      <div className="player-center">
        <div className="player-controls">
          <button type="button" aria-label="Shuffle">
            <FaRandom />
          </button>
          <button type="button" aria-label="Previous">
            <FaBackward />
          </button>
          <button type="button" className="pause-btn" aria-label="Pause">
            <FaPause />
          </button>
          <button type="button" aria-label="Next">
            <FaForward />
          </button>
          <button type="button" aria-label="Repeat">
            <FaRedo />
          </button>
        </div>

        <div className="progress-row">
          <span>1:24</span>
          <div className="progress-track">
            <div className="progress-fill" />
          </div>
          <span>3:48</span>
        </div>
      </div>

      <div className="volume-row">
        <div className="volume-track">
          <div className="volume-fill" />
        </div>
      </div>
    </footer>
  );
};

export default MusicPlayer;
