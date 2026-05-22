import { FaPlay } from "react-icons/fa";
import { Link } from "react-router-dom";

const PlaylistCard = ({ playlist, to }) => {
  const content = (
    <>
      <div className="cover-wrap">
        <img src={playlist.image} alt={playlist.title} />
        <button type="button" className="play-float" aria-label={`Play ${playlist.title}`}>
          <FaPlay />
        </button>
      </div>
      <h3>{playlist.title}</h3>
      <p>{playlist.songCount === undefined ? "Made for your next session" : `${playlist.songCount} songs`}</p>
    </>
  );

  return (
    <article className="playlist-card">
      {to ? (
        <Link to={to} className="card-link">
          {content}
        </Link>
      ) : (
        content
      )}
    </article>
  );
};

export default PlaylistCard;
