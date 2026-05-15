import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import RadioBanner from "./components/RadioBanner";
import RadioEpisodi from "./components/RadioEpisodi";
import NuoveUscite from "./components/NuoveUscite";
import AltroEsplorare from "./components/AltroEsplorare";
import PlayerBar from "./components/PlayerBar";
import Footer from "./components/Footer";

const App = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Navbar />

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {!isMobile && <Sidebar />}

        <main
          style={{
            flex: 1,
            overflowY: "auto",
            backgroundColor: "var(--bg-main)",
            padding: 24,
          }}
        >
          <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24 }}>
            Novità
          </h1>
          <RadioBanner />
          <RadioEpisodi />
          <NuoveUscite />
          <AltroEsplorare />
          <Footer />
        </main>
      </div>

      <PlayerBar />
    </div>
  );
};

export default App;
