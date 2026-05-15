const BANNERS = [
  {
    id: 1,
    tag: "NUOVA STAZIONE RADIO",
    desc: "Rilassati, al resto pensiamo noi. Ascolta Apple Music Chill",
    image: "/images/1a.png",
    label: "Chill",
  },
  {
    id: 2,
    tag: "NUOVA STAZIONE RADIO",
    desc: "Ecco la nuova casa della musica latina",
    image: "/images/1b.png",
    label: "Música Uno",
  },
];
const RadioBanner = () => {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: "flex", gap: 24, marginBottom: 12 }}>
        {BANNERS.map((b) => (
          <div key={b.id} style={{ flex: 1 }}>
            <p
              style={{
                fontSize: 10,
                fontWeight: 600,
                color: "var(--text-muted)",
                textTransform: "uppercase",
                marginBottom: 4,
              }}
            >
              {b.tag}
            </p>
            <p style={{ fontSize: 13, color: "var(--text-primary)" }}>
              {b.desc}
            </p>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 16 }}>
        {BANNERS.map((b) => (
          <div
            key={b.id}
            style={{
              flex: 1,
              borderRadius: 10,
              aspectRatio: "16/9",
              cursor: "pointer",
              overflow: "hidden",
            }}
          >
            <img
              src={b.image}
              alt={b.label}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RadioBanner;
