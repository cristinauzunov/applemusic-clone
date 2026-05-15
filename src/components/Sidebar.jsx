import { useState } from "react";

const NAV_ITEMS = [
  { label: "Home", icon: "bi-house-fill" },
  { label: "Novità", icon: "bi-square-fill" },
  { label: "Radio", icon: "bi-broadcast" },
];

const Sidebar = () => {
  const [active, setActive] = useState("Novità");
  const [hovered, setHovered] = useState(null);

  return (
    <aside
      style={{
        width: "var(--sidebar-width)",
        backgroundColor: "var(--bg-sidebar)",
        borderRight: "1px solid var(--border-color)",
        display: "flex",
        flexDirection: "column",
        padding: "12px 0",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          backgroundColor: "#3d3d3f",
          borderRadius: 6,
          margin: "0 10px 12px",
          padding: "5px 8px",
        }}
      >
        <i
          className="bi bi-search"
          style={{ color: "var(--accent-red)", fontSize: 12 }}
        />
        <input
          type="text"
          placeholder="Cerca"
          style={{
            flex: 1,
            backgroundColor: "transparent",
            border: "none",
            color: "var(--text-primary)",
            fontSize: 12,
            outline: "none",
          }}
        />
      </div>

      {NAV_ITEMS.map((item) => (
        <button
          key={item.label}
          onClick={() => setActive(item.label)}
          onMouseEnter={() => setHovered(item.label)}
          onMouseLeave={() => setHovered(null)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 14px",
            fontSize: 13,
            color:
              active === item.label || hovered === item.label
                ? "var(--text-primary)"
                : "var(--text-secondary)",
            backgroundColor:
              active === item.label || hovered === item.label
                ? "#4a4a4c"
                : "transparent",
            border: "none",
            textAlign: "left",
            cursor: "pointer",
            borderRadius: 6,
            margin: "0 4px",
            width: "calc(100% - 8px)",
          }}
        >
          <i
            className={`bi ${item.icon}`}
            style={{
              fontSize: 16,
              width: 20,
              textAlign: "center",
              color: "var(--accent-red)",
            }}
          />
          {item.label}
        </button>
      ))}
    </aside>
  );
};

export default Sidebar;
