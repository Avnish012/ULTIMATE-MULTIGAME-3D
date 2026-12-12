export default function RacingGamePage() {
  return (
    <main style={{ minHeight: "100vh", background: "#080a10", color: "#f4f6fb", padding: "48px 7%", fontFamily: "Arial, sans-serif" }}>
      <a href="/" style={{ color: "#b7ff35", textDecoration: "none", fontSize: 13 }}>← Back to game library</a>
      <section style={{ maxWidth: 760, margin: "100px auto" }}>
        <p style={{ color: "#b7ff35", letterSpacing: 3, fontSize: 11 }}>FIRST GAME · IN DEVELOPMENT</p>
        <h1 style={{ fontSize: "clamp(48px, 9vw, 90px)", lineHeight: 0.95, margin: "18px 0" }}>RACING <span style={{ color: "#b7ff35" }}>3D</span></h1>
        <p style={{ color: "#a8afbd", lineHeight: 1.8 }}>The first MULTIGAME 3D driving experience is being built. The next milestone is the playable 3D prototype with a controllable car, a circuit, a follow camera and lap timing.</p>
        <div style={{ border: "1px solid #ffffff20", background: "#111620", padding: 24, marginTop: 32 }}>
          <strong>Development roadmap</strong>
          <ol style={{ color: "#a8afbd", lineHeight: 2.1 }}>
            <li>3D circuit and vehicle prototype</li>
            <li>Keyboard and touch driving controls</li>
            <li>Lap timer and local best times</li>
            <li>AI opponents</li>
            <li>Online multiplayer rooms</li>
          </ol>
          <span style={{ color: "#b7ff35", fontSize: 11, letterSpacing: 1 }}>PLAYABLE BUILD NOT AVAILABLE YET</span>
        </div>
      </section>
    </main>
  );
}
