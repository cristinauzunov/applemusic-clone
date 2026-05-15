import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { togglePlay } from "../redux/playerSlice";

const PlayerBar = () => {
  const dispatch = useDispatch();
  const currentTrack = useSelector((state) => state.player.currentTrack);
  const isPlaying = useSelector((state) => state.player.isPlaying);
  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrack]);

  if (!currentTrack) return null;

  return (
    <div
      style={{
        backgroundColor: "var(--bg-sidebar)",
        borderTop: "1px solid var(--border-color)",
        padding: "10px 16px",
        display: "flex",
        alignItems: "center",
        gap: 12,
        height: 60,
        position: "sticky",
        bottom: 0,
      }}
    >
      <audio ref={audioRef} src={currentTrack.preview} />

      <img
        src={currentTrack.album.cover_small}
        alt={currentTrack.title}
        style={{ width: 40, height: 40, borderRadius: 6 }}
      />

      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 13, fontWeight: 600, margin: 0 }}>
          {currentTrack.title}
        </p>
        <p style={{ fontSize: 12, color: "var(--text-muted)", margin: 0 }}>
          {currentTrack.artist.name}
        </p>
      </div>

      <button
        style={{
          background: "none",
          border: "none",
          color: "white",
          cursor: "pointer",
        }}
      >
        <i className="bi bi-skip-start-fill" style={{ fontSize: 22 }} />
      </button>

      <button
        onClick={() => dispatch(togglePlay())}
        style={{
          background: "none",
          border: "none",
          color: "white",
          cursor: "pointer",
        }}
      >
        <i
          className={`bi bi-${isPlaying ? "pause-fill" : "play-fill"}`}
          style={{ fontSize: 22 }}
        />
      </button>

      <button
        style={{
          background: "none",
          border: "none",
          color: "white",
          cursor: "pointer",
        }}
      >
        <i className="bi bi-skip-end-fill" style={{ fontSize: 22 }} />
      </button>
    </div>
  );
};

export default PlayerBar;
