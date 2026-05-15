const EXPLORE_ITEMS = [
  "Esplora per genere",
  "Worldwide",
  "Video musicali",
  "Decenni",
  "Classifiche",
  "Nuovi artisti",
  "Attività e stati d'animo",
  "Audio spaziale",
  "Hit del passato",
];

const AltroEsplorare = () => {
  const isMobile = window.innerWidth <= 768;

  return (
    <div style={{ marginTop: 32 }}>
      <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 14 }}>
        Altro da esplorare
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
          gap: 10,
        }}
      >
        {EXPLORE_ITEMS.map((label) => (
          <div
            key={label}
            style={{
              backgroundColor: "var(--bg-card)",
              borderRadius: 8,
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              cursor: "pointer",
            }}
          >
            <span
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: "var(--accent-red)",
              }}
            >
              {label}
            </span>
            <i
              className="bi bi-chevron-right"
              style={{ color: "var(--accent-red)", fontSize: 14 }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AltroEsplorare;
