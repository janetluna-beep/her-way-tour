import logo from "../assets/img/logo.png";
import wrapped from "../assets/img/kesong-wrapped.jpg";
import plate from "../assets/img/kesong-plate.jpg";

export default function Hero() {
  return (
    <header className="hero" id="top" style={{ "--hero-img": `url(${wrapped})` }}>
      <div className="hero-inner">
        <img className="hero-logo" src={logo} alt="Her Way Travel and Tours logo" />
        <div>
          <h1 className="brand-title">Her Way</h1>
          <span className="pill">Tour Package</span>
        </div>
        <p className="lede">
          Experience the vibrant <strong>Kesong Puti Festival</strong>, explore
          local heritage, discover the art of traditional cheese-making, and
          enjoy an unforgettable <strong>Kabisera Cultural Night</strong>.
        </p>
        <div className="hero-photos">
          <img className="photo" src={wrapped} alt="Kesong puti wrapped in banana leaves" />
          <img className="photo" src={plate} alt="Sliced kesong puti and bread on a plate" />
        </div>
        <div className="hero-cta">
          <a className="btn alt" href="#play">
            🎮 Make kesong puti
          </a>
          <a className="btn ghost" href="#package">
            See the tour package
          </a>
        </div>
      </div>
    </header>
  );
}
