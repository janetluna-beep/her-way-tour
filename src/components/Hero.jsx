export default function Hero() {
  return (
    <header className="hero" id="top">
      <span className="leaf-deco" style={{ top: "10%", left: "6%" }}>
        🍃
      </span>
      <span className="leaf-deco" style={{ top: "18%", right: "8%", animationDelay: "1.2s" }}>
        🍃
      </span>
      <span className="leaf-deco" style={{ bottom: "12%", left: "12%", animationDelay: "2s" }}>
        🌿
      </span>
      <span className="leaf-deco" style={{ bottom: "20%", right: "12%", animationDelay: "0.6s" }}>
        🌿
      </span>

      <div className="hero-art" aria-hidden="true">
        🐃🥛🧀
      </div>
      <span className="sticker">Sta. Cruz, Laguna</span>
      <h1>Her Way</h1>
      <p className="tagline">Tour Package · A Taste of Tradition</p>
      <p className="lede">
        Ever wondered how the Philippines' beloved <strong>kesong puti</strong> is
        made? Play your way through the cheesemaking process below — then
        experience it for real at the Kesong Puti Festival with our 2-day
        heritage tour.
      </p>
      <div className="hero-cta">
        <a className="btn alt" href="#play">
          🎮 Play: Make Kesong Puti
        </a>
        <a className="btn ghost" href="#package">
          See the tour package
        </a>
      </div>
    </header>
  );
}
