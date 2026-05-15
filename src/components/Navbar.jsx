import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { togglePlay } from "../redux/playerSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const isPlaying = useSelector((state) => state.player.isPlaying);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav
      style={{
        height: "var(--navbar-height)",
        backgroundColor: "var(--bg-navbar)",
        borderBottom: "1px solid var(--border-color)",
        display: "flex",
        alignItems: "center",
        padding: "0 16px",
        position: "relative",
      }}
    >
      {isMobile ? (
        <>
          <button
            style={{
              background: "none",
              border: "none",
              color: "white",
              fontSize: 22,
              cursor: "pointer",
            }}
          >
            <i className="bi bi-list" />
          </button>

          <div
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
            }}
          >
            <img src="/logos/music.svg" alt="Apple Music" />
          </div>

          <button
            style={{
              marginLeft: "auto",
              backgroundColor: "var(--accent-red)",
              color: "white",
              border: "none",
              borderRadius: 6,
              padding: "5px 12px",
              fontWeight: 600,
              fontSize: 13,
              cursor: "pointer",
            }}
          >
            Accedi
          </button>
        </>
      ) : (
        <>
          <div
            style={{ display: "flex", alignItems: "center", gap: 16, flex: 1 }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                minWidth: "var(--sidebar-width)",
              }}
            >
              <img src="/logos/music.svg" alt="Apple Music" />
            </div>
            <button
              style={{
                background: "none",
                border: "none",
                color: "var(--text-secondary)",
                cursor: "pointer",
              }}
            >
              <i className="bi bi-shuffle" style={{ fontSize: 16 }} />
            </button>
            <button
              style={{
                background: "none",
                border: "none",
                color: "var(--text-secondary)",
                cursor: "pointer",
              }}
            >
              <i className="bi bi-skip-start-fill" style={{ fontSize: 20 }} />
            </button>
            <button
              style={{
                background: "none",
                border: "none",
                color: "white",
                cursor: "pointer",
              }}
              onClick={() => dispatch(togglePlay())}
            >
              <i
                className={`bi bi-${isPlaying ? "pause-fill" : "play-fill"}`}
                style={{ fontSize: 24 }}
              />
            </button>
            <button
              style={{
                background: "none",
                border: "none",
                color: "var(--text-secondary)",
                cursor: "pointer",
              }}
            >
              <i className="bi bi-skip-end-fill" style={{ fontSize: 20 }} />
            </button>
            <button
              style={{
                background: "none",
                border: "none",
                color: "var(--text-secondary)",
                cursor: "pointer",
              }}
            >
              <i className="bi bi-repeat" style={{ fontSize: 16 }} />
            </button>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              width: 500,
              flexShrink: 0,
            }}
          >
            <img src="/logos/apple.svg" alt="Apple" />
            <div
              style={{
                width: "100%",
                height: 4,
                backgroundColor: "#555",
                borderRadius: 2,
              }}
            >
              <div
                style={{
                  width: "35%",
                  height: "100%",
                  backgroundColor: "#aaa",
                  borderRadius: 2,
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              flex: 1,
              justifyContent: "flex-end",
            }}
          >
            <i
              className="bi bi-volume-down"
              style={{ color: "var(--text-secondary)", fontSize: 16 }}
            />
            <input
              type="range"
              min={0}
              max={100}
              defaultValue={70}
              style={{ width: 80, accentColor: "white" }}
            />
            <i
              className="bi bi-volume-up"
              style={{ color: "var(--text-secondary)", fontSize: 16 }}
            />
            <button
              style={{
                backgroundColor: "var(--accent-red)",
                color: "white",
                border: "none",
                borderRadius: 6,
                padding: "5px 12px",
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer",
              }}
            >
              Accedi
            </button>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;
