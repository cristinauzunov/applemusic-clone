const Footer = () => {
  const isMobile = window.innerWidth <= 768;

  return (
    <div
      style={{
        padding: "20px 28px",
        borderTop: "1px solid var(--border-color)",
        marginTop: 32,
      }}
    >
      {isMobile && (
        <div
          style={{
            fontSize: 12,
            color: "var(--text-secondary)",
            marginBottom: 6,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <i
            className="bi bi-chevron-right"
            style={{ fontSize: 12, color: "var(--text-secondary)" }}
          />
          <span
            style={{
              fontWeight: 600,
              color: "var(--text-primary)",
              cursor: "pointer",
            }}
          >
            Italia
          </span>
          <span style={{ cursor: "pointer" }}>English (UK)</span>
        </div>
      )}

      <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 6 }}>
        Copyright © 2024 <strong>Apple Inc.</strong> Tutti i diritti riservati.
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {[
          "Condizioni dei servizi internet",
          "Apple Music e privacy",
          "Avviso sui cookie",
          "Supporto",
          "Feedback",
        ].map((link) => (
          <a
            key={link}
            style={{
              fontSize: 11,
              color: "var(--text-muted)",
              cursor: "pointer",
              textDecoration: "none",
            }}
          >
            {link}
          </a>
        ))}
      </div>
    </div>
  );
};

export default Footer;
