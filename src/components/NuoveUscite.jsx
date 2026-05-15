import { useEffect, useState } from "react";
import MusicCard from "./MusicCard";

const NuoveUscite = () => {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);

  const isMobile = window.innerWidth <= 768;

  useEffect(() => {
    fetch('https://striveschool-api.herokuapp.com/api/deezer/search?q=hits')
      .then((res) => res.json())
      .then((data) => {
        setTracks(data.data.slice(0, 10));
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading)
    return <p style={{ color: "var(--text-secondary)" }}>Caricamento...</p>;

  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 14 }}>
        Nuove uscite
        <i
          className="bi bi-chevron-right"
          style={{ fontSize: 14, color: "var(--text-muted)", marginLeft: 6 }}
        />
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile
            ? "repeat(3, 1fr)"
            : "repeat(5, minmax(120px, 1fr))",
          gap: 14,
        }}
      >
        {tracks.map((track) => (
          <MusicCard key={track.id} track={track} />
        ))}
      </div>
    </div>
  );
};

export default NuoveUscite;
