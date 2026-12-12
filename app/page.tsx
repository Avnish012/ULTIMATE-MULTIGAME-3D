const games = [
  { title: "Racing 3D", type: "RACING", status: "IN DEVELOPMENT", description: "Build your garage, master the circuit and chase your best lap.", featured: true },
  { title: "Adventure World", type: "ADVENTURE", status: "COMING SOON", description: "Explore new worlds, complete missions and discover hidden places." },
  { title: "Battle Arena", type: "ACTION", status: "COMING SOON", description: "Enter the arena and test your skills against other players." },
  { title: "Football 3D", type: "SPORTS", status: "COMING SOON", description: "Build a team and take your place on the pitch." },
];

export default function HomePage() {
  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/"><span className="brand-icon">M</span> MULTIGAME <b>3D</b></a>
        <nav><a className="selected" href="#home">Home</a><a href="#games">Games</a><a href="#coming">Coming soon</a></nav>
        <button className="profile" type="button">PLAYER</button>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">YOUR NEXT GAME STARTS HERE</p>
          <h1>ONE WORLD.<br /><span>ENDLESS GAMES.</span></h1>
          <p className="intro">Discover new worlds, take on challenges and play your way. One platform. A growing universe of games.</p>
          <a className="primary" href="#games">Explore games <span>→</span></a>
          <p className="hero-foot">01 GAME IN DEVELOPMENT　·　BUILT FOR DESKTOP & MOBILE</p>
        </div>
        <div className="hero-emblem" aria-hidden="true"><div className="orbit"></div><strong>M</strong><span>PLAY</span></div>
      </section>

      <section className="library" id="games">
        <div className="section-title"><div><p className="eyebrow">THE GAME LIBRARY</p><h2>CHOOSE YOUR NEXT <span>ADVENTURE</span></h2></div><small>04 EXPERIENCES</small></div>
        <div className="cards">
          {games.map((game, index) => (
            <article className="game-card" key={game.title}>
              <div className={"game-art art-" + index}><span>0{index + 1}</span><strong>{["↗", "◇", "✳", "◎"][index]}</strong><small>{game.type}</small></div>
              <div className="game-details"><div className="game-heading"><h3>{game.title}</h3><label>{game.status}</label></div><p>{game.description}</p>{game.featured ? <a href="/games/racing">View game details →</a> : <small>More details soon</small>}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="coming" id="coming"><div><p className="eyebrow">THE UNIVERSE IS EXPANDING</p><h2>MORE GAMES.<br /><span>MORE WAYS TO PLAY.</span></h2></div><p>Start with Racing 3D, then grow the library with independent game experiences that all live inside MULTIGAME 3D.</p></section>
      <footer><a className="brand" href="/"><span className="brand-icon">M</span> MULTIGAME <b>3D</b></a><small>© 2026 MULTIGAME 3D. BUILT TO PLAY.</small></footer>
    </main>
  );
}
