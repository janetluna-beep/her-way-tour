import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Game from "./components/game/Game";
import Tradition from "./components/Tradition";
import Package from "./components/Package";
import Contact, { CONTACT } from "./components/Contact";
import logo from "./assets/img/logo.png";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Game />
        <Tradition />
        <Package />
        <Contact />
      </main>
      <footer className="footer">
        <img src={logo} alt="Her Way Travel and Tours" />
        <p>A Taste of Tradition · Sta. Cruz, Laguna 🍃</p>
      </footer>
      <div className="actionbar" aria-label="Quick actions">
        <a className="primary" href={CONTACT.book}>
          Book Now
        </a>
        <a href={CONTACT.phone}>Contact Us</a>
        <a href={CONTACT.website}>Website</a>
      </div>
    </>
  );
}
