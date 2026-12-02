import logo from "../assets/img/logo.png";

export default function Nav() {
  return (
    <nav className="nav" aria-label="Main navigation">
      <div className="nav-inner">
        <a className="nav-brand" href="#top">
          <img src={logo} alt="" />
          Her Way
        </a>
        <a className="nav-link" href="#tradition">
          Tradition
        </a>
        <a className="nav-link" href="#package">
          Tour Package
        </a>
        <a className="nav-link" href="#book">
          Book
        </a>
        <a className="btn alt" href="#play">
          🎮 Play
        </a>
      </div>
    </nav>
  );
}
